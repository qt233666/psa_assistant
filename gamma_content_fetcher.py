#!/usr/bin/env python3
"""
Gamma内容获取代理服务器
用于获取Gamma.app的内容并处理Cloudflare挑战
"""

import http.server
import socketserver
import urllib.request
import urllib.parse
import json
import ssl
import sys
import os
from urllib.request import Request, urlopen
import re

# 配置
PORT = 8080
PROXY_TYPE = "http"  # 代理类型：http
PROXY_HOST = "127.0.0.1"  # 代理地址
PROXY_PORT = 1082  # 代理端口

class ProxyHandler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        try:
            # 解析查询参数
            parsed_path = urllib.parse.urlparse(self.path)
            query_params = urllib.parse.parse_qs(parsed_path.query)
            
            if 'url' not in query_params:
                self.send_error(400, "Missing 'url' parameter")
                return
                
            target_url = query_params['url'][0]
            
            # 设置代理
            proxy_handler = urllib.request.ProxyHandler({
                'http': f'http://{PROXY_HOST}:{PROXY_PORT}',
                'https': f'http://{PROXY_HOST}:{PROXY_PORT}'
            })
            
            # 创建opener
            opener = urllib.request.build_opener(proxy_handler)
            
            # 添加用户代理头，模拟浏览器访问
            headers = {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
            
            # 创建请求
            req = Request(target_url, headers=headers)
            
            # 发送请求
            with opener.open(req) as response:
                content = response.read()
                content_type = response.headers.get('Content-Type', 'text/html')
                
                # 检查是否是Cloudflare挑战页面
                if content_type and 'text/html' in content_type:
                    content_str = content.decode('utf-8', errors='ignore')
                    if 'cloudflare' in content_str.lower() and 'challenge' in content_str.lower():
                        # 返回错误信息
                        self.send_response(403)
                        self.send_header('Content-type', 'application/json')
                        self.end_headers()
                        self.wfile.write(json.dumps({
                            'error': 'Cloudflare challenge detected',
                            'message': '无法通过代理访问Cloudflare保护的页面'
                        }).encode('utf-8'))
                        return
                
                # 返回成功响应
                self.send_response(200)
                self.send_header('Content-type', content_type)
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                self.wfile.write(content)
                
        except Exception as e:
            # 返回错误信息
            self.send_response(500)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({
                'error': str(e),
                'message': '获取内容时出错'
            }).encode('utf-8'))

def run_server():
    with socketserver.TCPServer(("", PORT), ProxyHandler) as httpd:
        print(f"代理服务器启动在端口 {PORT}")
        print(f"使用代理: {PROXY_TYPE}://{PROXY_HOST}:{PROXY_PORT}")
        print("使用方法: http://localhost:8080/?url=https://gamma.app/docs/...")
        httpd.serve_forever()

if __name__ == "__main__":
    run_server()