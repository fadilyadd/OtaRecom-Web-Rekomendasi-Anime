from playwright.sync_api import sync_playwright
import time
import os

html_mermaid = """
<!DOCTYPE html>
<html>
<head>
  <script src="https://cdn.jsdelivr.net/npm/mermaid/dist/mermaid.min.js"></script>
  <style>body { background: white; margin: 0; padding: 20px; display: flex; justify-content: center; }</style>
</head>
<body>
  <div class="mermaid">
    graph TD
    A[Identifikasi Masalah & Analisis Kebutuhan] --> B[Perancangan Arsitektur Next.js & AI]
    B --> C[Implementasi Antarmuka UI/UX]
    C --> D[Integrasi Model Llama 3.3 via Flowise]
    D --> E[Pengujian Fungsionalitas Chatbot]
    E --> F[Evaluasi & Pembuatan Laporan Akhir]
    
    style A fill:#e1f5fe,stroke:#0288d1,stroke-width:2px,color:#000
    style B fill:#e1f5fe,stroke:#0288d1,stroke-width:2px,color:#000
    style C fill:#e1f5fe,stroke:#0288d1,stroke-width:2px,color:#000
    style D fill:#e1f5fe,stroke:#0288d1,stroke-width:2px,color:#000
    style E fill:#e1f5fe,stroke:#0288d1,stroke-width:2px,color:#000
    style F fill:#e1f5fe,stroke:#0288d1,stroke-width:2px,color:#000
  </div>
  <script>mermaid.initialize({startOnLoad:true, theme: 'default'});</script>
</body>
</html>
"""

def main():
    with open('flowchart.html', 'w') as f:
        f.write(html_mermaid)

    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1280, "height": 800})
        
        # 1. Flowchart
        page.goto('file://' + os.path.abspath('flowchart.html'))
        time.sleep(2) # wait for mermaid to render
        element = page.locator('.mermaid')
        element.screenshot(path='flowchart_pro.png')
        
        # 2. App Screenshots
        try:
            page.goto('http://localhost:3000', wait_until='networkidle')
            time.sleep(2)
            
            # Hero section
            page.screenshot(path='screenshot_hero.png')
            
            # Scroll to Chat
            page.evaluate("window.scrollTo(0, 800)")
            time.sleep(1)
            page.screenshot(path='screenshot_chat.png')
            
            # Scroll down more for Genre
            page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
            time.sleep(1)
            page.screenshot(path='screenshot_genre.png')
        except Exception as e:
            print("Failed to capture app:", e)
            
        browser.close()

if __name__ == '__main__':
    main()
