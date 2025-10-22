#!/usr/bin/env python3
"""
简化版Gamma内容获取代理服务器
使用HTTP代理获取内容
"""

import http.server
import socketserver
import urllib.request
import urllib.parse
import urllib.error
import json
import sys

# 配置
PORT = 8081
PROXY_TYPE = "http"  # 代理类型：http
PROXY_HOST = "127.0.0.1"  # 代理地址
PROXY_PORT = 1082  # 代理端口
USE_PROXY = False  # 是否使用代理，如果代理不可用可以设为False
FALLBACK_TO_DIRECT = True  # 如果代理失败，是否回退到直接连接

class SimpleProxyHandler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        try:
            # 解析查询参数
            parsed_path = urllib.parse.urlparse(self.path)
            query_params = urllib.parse.parse_qs(parsed_path.query)
            
            if 'url' not in query_params:
                self.send_error(400, "Missing 'url' parameter")
                return
                
            target_url = query_params['url'][0]
            print(f"Fetching URL: {target_url}")
            
            # 创建请求
            req = urllib.request.Request(target_url)
            req.add_header('User-Agent', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36')
            req.add_header('Accept', 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7')
            req.add_header('Accept-Language', 'zh-CN,zh;q=0.9,en;q=0.8')
            req.add_header('Accept-Encoding', 'gzip, deflate, br')
            req.add_header('Connection', 'keep-alive')
            req.add_header('Upgrade-Insecure-Requests', '1')
            req.add_header('Sec-Fetch-Dest', 'document')
            req.add_header('Sec-Fetch-Mode', 'navigate')
            req.add_header('Sec-Fetch-Site', 'none')
            req.add_header('Sec-Fetch-User', '?1')
            req.add_header('Cache-Control', 'max-age=0')
            req.add_header('Sec-Ch-Ua', '"Not_A Brand";v="8", "Chromium";v="120", "Google Chrome";v="120"')
            req.add_header('Sec-Ch-Ua-Mobile', '?0')
            req.add_header('Sec-Ch-Ua-Platform', '"macOS"')
            
            # 尝试发送请求
            content = ""
            proxy_used = False
            direct_used = False
            
            # 首先尝试使用代理（如果USE_PROXY为True）
            if USE_PROXY:
                try:
                    proxy_handler = urllib.request.ProxyHandler({
                        'http': f'http://{PROXY_HOST}:{PROXY_PORT}',
                        'https': f'http://{PROXY_HOST}:{PROXY_PORT}'
                    })
                    opener = urllib.request.build_opener(proxy_handler)
                    print(f"尝试使用代理: {PROXY_TYPE}://{PROXY_HOST}:{PROXY_PORT}")
                    
                    with opener.open(req, timeout=30) as response:
                        content = response.read()
                        proxy_used = True
                        print("代理请求成功")
                except Exception as proxy_error:
                    print(f"代理请求失败: {str(proxy_error)}")
                    if not FALLBACK_TO_DIRECT:
                        raise proxy_error
            
            # 如果代理失败且允许回退，尝试直接连接
            if not proxy_used:
                if FALLBACK_TO_DIRECT and USE_PROXY:
                    print("代理失败，回退到直接连接")
                elif not USE_PROXY:
                    print("不使用代理，直接连接")
                    
                opener = urllib.request.build_opener()
                with opener.open(req, timeout=30) as response:
                    content = response.read().decode('utf-8')
                    direct_used = True
                    print("直接连接成功")
                
            # 返回内容
            response_data = {
                'success': True,
                'content': content
            }
            
            # 发送响应
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            
            self.wfile.write(json.dumps(response_data).encode('utf-8'))
            
        except urllib.error.HTTPError as e:
            print(f"HTTP Error: {e.code} - {e.reason}")
            error_content = ""
            try:
                error_content = e.read().decode('utf-8')
            except:
                pass
                
            self.send_response(500)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            
            error_response = {
                'success': False,
                'error': f'HTTP {e.code}: {e.reason}',
                'message': f'无法获取Gamma内容 (HTTP {e.code})，请在新标签页中直接访问链接',
                'details': error_content[:500] if error_content else ""
            }
            self.wfile.write(json.dumps(error_response).encode('utf-8'))
            
        except Exception as e:
            print(f"Error: {str(e)}")
            self.send_response(500)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            
            error_response = {
                'success': False,
                'error': str(e),
                'message': '无法获取Gamma内容，请在新标签页中直接访问链接'
            }
            self.wfile.write(json.dumps(error_response).encode('utf-8'))
    
    def do_OPTIONS(self):
        # 处理CORS预检请求
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

def run_server():
    """启动代理服务器"""
    try:
        with socketserver.TCPServer(("", PORT), SimpleProxyHandler) as httpd:
            print(f"简化版代理服务器启动在端口 {PORT}")
            if USE_PROXY:
                print(f"配置使用代理: {PROXY_TYPE}://{PROXY_HOST}:{PROXY_PORT}")
                if FALLBACK_TO_DIRECT:
                    print("如果代理失败，将回退到直接连接")
            else:
                print("不使用代理，直接连接")
            print(f"访问 http://localhost:{PORT}/?url=<您的Gamma链接>")
            print("按 Ctrl+C 停止服务器")
            httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n服务器已停止")
    except Exception as e:
        print(f"服务器错误: {e}")

if __name__ == "__main__":
    run_server()