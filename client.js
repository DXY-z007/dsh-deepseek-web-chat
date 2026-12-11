/**
 * DeepSeek Web chat inside DeepSeek Harness Desktop.
 *
 * Adds a left-sidebar entry (`sidebar.panellist`) and a main panel (`main`)
 * that embeds https://chat.deepseek.com/ through the desktop webview bridge
 * exposed by the Electron preload as `window.dshDesktop.browser`.
 *
 * The embedded page talks to DeepSeek's own web backend with the user's web
 * session, so it never calls the Harness model API and does not spend tokens.
 */
window.__ModuleLoader__.load({
  id: 'dsh-deepseek-web-chat',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const NS = 'deepseek-web-chat'
    const PANEL_ID = 'deepseek-web-chat'
    const WORKSPACE = 'deepseek-web-chat'
    const CHAT_URL = 'https://chat.deepseek.com/'
    const WHALE_PATH = "M168.384 12.9517C168.138 12.8317 168.033 13.0607 167.889 13.1767C167.84 13.2142 167.799 13.2632 167.757 13.3082C167.399 13.6912 166.98 13.9427 166.433 13.9127C165.632 13.8677 164.949 14.1192 164.345 14.7312C164.217 13.9767 163.79 13.5262 163.141 13.2372C162.802 13.0872 162.458 12.9367 162.22 12.6102C162.054 12.3776 162.009 12.1186 161.926 11.8631C161.873 11.7091 161.82 11.5516 161.643 11.5251C161.45 11.4951 161.375 11.6566 161.299 11.7916C160.997 12.3436 160.88 12.9517 160.892 13.5677C160.918 14.9532 161.503 16.0568 162.666 16.8418C162.798 16.9318 162.832 17.0218 162.79 17.1533C162.711 17.4238 162.617 17.6863 162.534 17.9568C162.481 18.1293 162.402 18.1673 162.217 18.0918C161.579 17.8253 161.028 17.4308 160.541 16.9543C159.714 16.1548 158.967 15.2722 158.035 14.5812C157.816 14.4197 157.597 14.2697 157.37 14.1267C156.419 13.2032 157.495 12.4446 157.744 12.3546C158.004 12.2606 157.834 11.9376 156.993 11.9416C156.151 11.9451 155.381 12.2271 154.4 12.6027C154.256 12.6592 154.105 12.7002 153.951 12.7342C153.06 12.5652 152.135 12.5277 151.169 12.6367C149.35 12.8392 147.897 13.6992 146.829 15.1672C145.546 16.9318 145.244 18.9368 145.613 21.0279C146.002 23.232 147.127 25.0565 148.855 26.4831C150.648 27.9621 152.713 28.6871 155.068 28.5481C156.499 28.4656 158.091 28.2741 159.888 26.7536C160.341 26.9791 160.816 27.0691 161.605 27.1366C162.212 27.1931 162.797 27.1066 163.25 27.0126C163.96 26.8626 163.911 26.2056 163.654 26.0851C161.575 25.1165 162.031 25.5105 161.616 25.1915C162.673 23.9415 164.287 21.7194 164.785 18.6938C164.834 18.3598 164.896 17.8893 164.889 17.6188C164.885 17.4538 164.923 17.3898 165.111 17.3708C165.632 17.3108 166.138 17.1683 166.603 16.9128C167.95 16.1768 168.494 14.9677 168.622 13.5187C168.641 13.2972 168.618 13.0682 168.384 12.9517ZM156.642 25.9951C154.626 24.4105 153.649 23.889 153.245 23.9115C152.868 23.934 152.936 24.366 153.019 24.6475C153.106 24.9255 153.219 25.117 153.377 25.361C153.487 25.5225 153.562 25.7625 153.268 25.9431C152.619 26.3446 151.49 25.808 151.437 25.7815C150.124 25.008 149.025 23.987 148.251 22.5905C147.504 21.2464 147.07 19.8044 146.998 18.2653C146.979 17.8938 147.089 17.7623 147.459 17.6948C147.946 17.6048 148.448 17.5858 148.934 17.6573C150.992 17.9578 152.743 18.8773 154.211 20.3344C155.049 21.1639 155.683 22.1554 156.336 23.124C157.03 24.1525 157.777 25.1325 158.729 25.9361C159.065 26.2176 159.333 26.4316 159.589 26.5896C158.816 26.6761 157.525 26.6946 156.642 25.9961V25.9951ZM157.608 19.7814C157.608 19.6164 157.74 19.4849 157.906 19.4849C157.943 19.4849 157.977 19.4924 158.008 19.5034C158.049 19.5184 158.087 19.5409 158.117 19.5749C158.17 19.6274 158.2 19.7024 158.2 19.7814C158.2 19.9464 158.068 20.0779 157.902 20.0779C157.736 20.0779 157.608 19.9464 157.608 19.7814ZM160.608 21.3204C160.416 21.3994 160.223 21.4669 160.038 21.4744C159.751 21.4894 159.438 21.3729 159.268 21.2304C159.004 21.0089 158.815 20.8849 158.736 20.4984C158.702 20.3334 158.721 20.0779 158.751 19.9314C158.819 19.6159 158.744 19.4134 158.521 19.2294C158.34 19.0793 158.11 19.0378 157.857 19.0378C157.762 19.0378 157.676 18.9963 157.611 18.9628C157.506 18.9103 157.419 18.7788 157.502 18.6173C157.528 18.5648 157.657 18.4373 157.687 18.4148C158.03 18.2193 158.426 18.2833 158.793 18.4298C159.132 18.5688 159.389 18.8238 159.759 19.1844C160.136 19.6199 160.204 19.7399 160.419 20.0669C160.589 20.3224 160.744 20.5849 160.85 20.8854C160.914 21.0729 160.831 21.2264 160.608 21.3204Z"

    const dictionaries = {
      zh: {
        panel: 'DeepSeek 网页版',
        loading: '正在打开 DeepSeek 网页版…',
        errorTitle: '页面加载失败',
        errorHint: '请检查网络连接后重试。',
        retry: '重试',
        unsupportedTitle: '请在桌面端使用',
        unsupportedHint: '该入口需要 DeepSeek Harness 桌面端来嵌入 DeepSeek 网页版。',
        popupTitle: '网页内容',
        close: '关闭',
        railTitle: '对话',
        newChat: '新建对话',
        history: '历史对话',
        loadingHistory: '正在读取网页对话…',
        emptyHistory: '登录后会在里显示网页对话',
        historyError: '暂时无法读取网页对话，登录后会自动刷新',
        untitled: '未命名对话',
        refresh: '刷新',
        manage: '管理',
        cancel: '取消',
        selectAll: '全选',
        selected: '已选',
        delete: '删除',
        deleteConfirm: '确定删除这个对话吗？',
        deleteSelectedConfirm: '确定删除选中的对话吗？',
        deleting: '正在删除…',
        deleteFailed: '删除失败，请重试',
      },
      en: {
        panel: 'DeepSeek Web',
        loading: 'Opening DeepSeek Web…',
        errorTitle: 'Could not load the page',
        errorHint: 'Check your network connection and try again.',
        retry: 'Retry',
        unsupportedTitle: 'Open this in the desktop app',
        unsupportedHint: 'This entry needs DeepSeek Harness Desktop to embed DeepSeek Web.',
        popupTitle: 'Web content',
        close: 'Close',
        railTitle: 'Chats',
        newChat: 'New chat',
        history: 'History',
        loadingHistory: 'Reading web conversations…',
        emptyHistory: 'Sign in to see your web conversations here',
        historyError: 'Could not read web conversations. Sign in and refresh.',
        untitled: 'Untitled chat',
        refresh: 'Refresh',
        manage: 'Manage',
        cancel: 'Cancel',
        selectAll: 'Select all',
        selected: 'Selected',
        delete: 'Delete',
        deleteConfirm: 'Delete this conversation?',
        deleteSelectedConfirm: 'Delete the selected conversations?',
        deleting: 'Deleting…',
        deleteFailed: 'Delete failed. Please retry.',
      },
    }

    let translate = key => key

    /**
     * DeepSeek Web treats any user agent containing `Electron/<version>` as an
     * unsupported embedded environment. Remove only that token; the Chromium
     * fingerprint and the rest of the user agent stay untouched.
     */
    function cleanUserAgent(userAgent) {
      return String(userAgent || '')
        .replace(/\s*Electron\/[\d.]+/gi, '')
        .replace(/\s{2,}/g, ' ')
        .trim()
    }

    const WHALE_SVG =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="145.467 11.5215 23.16 17.0435" width="100%" height="100%" fill="#ffffff"><path d="' +
      WHALE_PATH +
      '"/></svg>'

    /**
     * Reads the signed-in web account's conversation list through the web page
     * itself. executeJavaScript does not reliably await returned promises, so
     * the fetch writes a global that the embedder polls.
     */
    const HISTORY_JS = `(() => {
      window.__dswcHistory = JSON.stringify({ ok: false, error: 'pending' })
      const readToken = () => {
        const raw = localStorage.getItem('userToken') || localStorage.getItem('user_token') || ''
        if (!raw) return ''
        try {
          const parsed = JSON.parse(raw)
          if (typeof parsed === 'string') return parsed
          if (parsed && typeof parsed === 'object') {
            return String(parsed.value || parsed.token || parsed.access_token || (parsed.data && parsed.data.value) || '')
          }
        } catch (error) {
          return raw
        }
        return raw
      }
      const token = String(readToken() || '').replace(/^Bearer\\s+/i, '').trim()
      ;(async () => {
        try {
          const response = await fetch('/api/v0/chat_session/fetch_page?count=40', {
            method: 'GET',
            credentials: 'include',
            headers: token ? { authorization: 'Bearer ' + token } : {},
          })
          const payload = await response.json()
          if (payload && payload.code !== undefined && payload.code !== 0) {
            throw new Error('web api code ' + payload.code)
          }
          const root = payload && payload.data ? payload.data : payload
          const biz = root && root.biz_data ? root.biz_data : root
          const rows = (biz && (biz.chat_sessions || biz.sessions)) || []
          const sessions = rows
            .map(item => ({
              id: String(item.id || item.session_id || ''),
              title: String(item.title || item.name || ''),
              updatedAt: Number(item.updated_at || item.updatedAt || 0),
            }))
            .filter(item => item.id)
          if (!sessions.length) {
            const seen = new Set()
            for (const link of document.querySelectorAll('a[href*="/a/chat/s/"]')) {
              const href = String(link.getAttribute('href') || '')
              const id = href.split('/').filter(Boolean).pop() || ''
              if (!id || seen.has(id)) continue
              seen.add(id)
              sessions.push({ id, title: String(link.textContent || '').trim(), updatedAt: 0 })
            }
          }
          window.__dswcHistory = JSON.stringify({ ok: true, sessions })
        } catch (error) {
          window.__dswcHistory = JSON.stringify({
            ok: false,
            error: String((error && error.message) || error),
          })
        }
      })()
      return 'pending'
    })()`

    /**
     * Deletes one or more web conversations through the page's own API. The
     * page keeps the bearer token in localStorage; the request is same-origin.
     */
    const DELETE_SESSIONS_JS = ids => `(() => {
      const ids = ${JSON.stringify(ids)}
      const readToken = () => {
        const raw = localStorage.getItem('userToken') || localStorage.getItem('user_token') || ''
        if (!raw) return ''
        try {
          const parsed = JSON.parse(raw)
          if (typeof parsed === 'string') return parsed
          if (parsed && typeof parsed === 'object') {
            return String(parsed.value || parsed.token || parsed.access_token || (parsed.data && parsed.data.value) || '')
          }
        } catch (error) {
          return raw
        }
        return raw
      }
      const token = String(readToken() || '').replace(/^Bearer\\s+/i, '').trim()
      if (!token) {
        window.__dswcDeleteResult = JSON.stringify({ ok: false, error: 'no-token', results: [] })
        return 'started'
      }
      window.__dswcDeleteResult = ''
      ;(async () => {
        const results = []
        for (const id of ids) {
          try {
            const response = await fetch('/api/v0/chat_session/delete', {
              method: 'POST',
              credentials: 'include',
              headers: {
                'content-type': 'application/json',
                authorization: 'Bearer ' + token,
              },
              body: JSON.stringify({ chat_session_id: id }),
            })
            const text = await response.text()
            let payload = null
            try {
              payload = JSON.parse(text)
            } catch (error) {
              /* tolerate empty/non-JSON responses */
            }
            results.push({
              id,
              ok: response.ok && (!payload || payload.code === 0 || payload.code === undefined),
              status: response.status,
              code: payload && payload.code,
            })
          } catch (error) {
            results.push({ id, ok: false, error: String((error && error.message) || error) })
          }
        }
        window.__dswcDeleteResult = JSON.stringify({
          ok: results.every(item => item.ok),
          results,
        })
      })()
      return 'started'
    })()`

    /**
     * The web app renders its wordmark as the largest centered element near the
     * top of the page. Put the Harness whale over exactly that box, keeping the
     * original element in place so the layout does not move.
     */
    const BRAND_JS = `(() => {
      const WHALE = ${JSON.stringify(WHALE_SVG)}
      const PATH = ${JSON.stringify(WHALE_PATH)}
      const MARK = '#dswc-brand-logo'
      for (const svg of document.querySelectorAll('svg')) {
        const viewBox = svg.getAttribute('viewBox')
        if (viewBox !== '0 0 27 24' && viewBox !== '0 0 35 26') continue
        if (svg.dataset.dswcWhale === '1') continue
        while (svg.firstChild) svg.removeChild(svg.firstChild)
        svg.setAttribute('viewBox', '145.467 11.5215 23.16 17.0435')
        svg.setAttribute('fill', '#ffffff')
        const whale = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        whale.setAttribute('d', PATH)
        whale.setAttribute('fill', '#ffffff')
        svg.appendChild(whale)
        svg.dataset.dswcWhale = '1'
      }
      for (const path of document.querySelectorAll('path')) {
        if (path.closest(MARK)) continue
        const shape = path.getAttribute('d') || ''
        if (shape.indexOf('168.384 12.9517') === -1 && shape.indexOf('156.642 25.9951') === -1) continue
        const svg = path.closest('svg')
        if (!svg || svg.dataset.dswcWhale === '1') continue
        svg.setAttribute('viewBox', '145.467 11.5215 23.16 17.0435')
        svg.setAttribute('fill', '#ffffff')
        svg.setAttribute('preserveAspectRatio', 'xMidYMid meet')
        for (const other of svg.querySelectorAll('path')) {
          if (other !== path) other.style.display = 'none'
        }
        path.setAttribute('d', PATH)
        path.setAttribute('fill', '#ffffff')
        svg.dataset.dswcWhale = '1'
      }
      for (const svg of document.querySelectorAll('svg')) {
        if (svg.closest(MARK) || svg.dataset.dswcWhale === '1') continue
        if (svg.closest('button, a, [role="button"], [role="menuitem"]')) continue
        const rect = svg.getBoundingClientRect()
        if (rect.width < 14 || rect.width > 90 || rect.height < 10 || rect.height > 90) continue
        const paths = svg.querySelectorAll('path')
        if (!paths.length || paths.length > 3) continue
        const blue = value => /#4d6bfe|rgb\\(77,\\s*107,\\s*254\\)/i.test(String(value || ''))
        let isBlue = blue(svg.getAttribute('fill'))
        for (const candidate of paths) {
          if (blue(candidate.getAttribute('fill')) || blue(candidate.getAttribute('stroke'))) isBlue = true
        }
        if (!isBlue) continue
        const path = paths[0]
        svg.setAttribute('viewBox', '145.467 11.5215 23.16 17.0435')
        svg.setAttribute('fill', '#ffffff')
        svg.setAttribute('preserveAspectRatio', 'xMidYMid meet')
        for (const other of paths) {
          if (other !== path) other.style.display = 'none'
        }
        path.setAttribute('d', PATH)
        path.setAttribute('fill', '#ffffff')
        svg.dataset.dswcWhale = '1'
      }
      for (const img of document.querySelectorAll('img')) {
        if (img.dataset.dswcWhale === '1') continue
        const alt = String(img.alt || '').toLowerCase()
        const src = String(img.currentSrc || img.src || '').toLowerCase()
        if (!/deepseek|whale|logo/.test(alt + ' ' + src)) continue
        const rect = img.getBoundingClientRect()
        if (rect.width < 14 || rect.width > 140 || rect.height < 10) continue
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(WHALE)
        img.dataset.dswcWhale = '1'
      }
      const oldHolder = document.querySelector(MARK)
      const oldOriginal = document.querySelector('[data-dswc-original-logo="1"]')
      if (oldHolder && oldOriginal && oldOriginal.isConnected) {
        const current = oldOriginal.getBoundingClientRect()
        if (current.width >= 60 && current.height >= 20) {
          oldHolder.style.left = current.left + 'px'
          oldHolder.style.top = current.top + 'px'
          oldHolder.style.width = current.width + 'px'
          oldHolder.style.height = current.height + 'px'
          return 'kept'
        }
      }
      if (oldHolder) oldHolder.remove()
      const vw = window.innerWidth
      const vh = window.innerHeight
      let best = null
      let bestArea = 0
      for (const el of document.querySelectorAll('img, svg')) {
        if (el.closest(MARK)) continue
        if (el.dataset && el.dataset.dswcOriginalLogo === '1') continue
        const rect = el.getBoundingClientRect()
        if (rect.width < 60 || rect.height < 20) continue
        if (rect.top < 0 || rect.top > vh * 0.55) continue
        if (Math.abs(rect.left + rect.width / 2 - vw / 2) > Math.min(180, vw * 0.25)) continue
        const area = rect.width * rect.height
        if (area > bestArea) {
          best = el
          bestArea = area
        }
      }
      if (!best) return 'none'
      const rect = best.getBoundingClientRect()
      const holder = document.createElement('div')
      holder.id = 'dswc-brand-logo'
      holder.style.cssText =
        'position:fixed;left:' + rect.left + 'px;top:' + rect.top + 'px;width:' +
        rect.width + 'px;height:' + rect.height + 'px;z-index:2147483647;' +
        'pointer-events:none;display:flex;align-items:center;justify-content:center;'
      holder.innerHTML = WHALE
      best.style.visibility = 'hidden'
      best.dataset.dswcOriginalLogo = '1'
      document.body.appendChild(holder)
      return 'replaced'
    })()`

    const HIDE_SIDEBAR_JS = `(() => {
      const hide = () => {
        const previous = window.__dswcHiddenSidebar
        if (previous && previous.isConnected && previous.style.getPropertyValue('display') === 'none') {
          return 'hidden'
        }
        const vh = window.innerHeight
        let best = null
        let bestArea = 0
        for (const el of document.querySelectorAll('aside, nav, div, section')) {
          if (el.id === 'dswc-brand-logo' || el.closest('#dswc-brand-logo')) continue
          const rect = el.getBoundingClientRect()
          if (rect.width < 180 || rect.width > 430) continue
          if (rect.height < vh * 0.55) continue
          if (rect.left > 60) continue
          const text = el.innerText || ''
          if (!/新建对话|New chat|Chat history|历史对话/.test(text) &&
              !el.querySelector('a[href*="/a/chat/s/"]')) continue
          const area = rect.width * rect.height
          if (area > bestArea) {
            best = el
            bestArea = area
          }
        }
        if (!best) return 'none'
        best.style.setProperty('display', 'none', 'important')
        window.__dswcHiddenSidebar = best
        return 'hidden'
      }
      window.__dswcHideSidebarNow = hide
      hide()
      if (!window.__dswcSidebarObserver) {
        let scheduled = false
        const schedule = () => {
          if (scheduled) return
          scheduled = true
          requestAnimationFrame(() => {
            scheduled = false
            hide()
          })
        }
        window.__dswcSidebarObserver = new MutationObserver(schedule)
        window.__dswcSidebarObserver.observe(document.documentElement, {
          childList: true,
          subtree: true,
        })
      }
      return 'installed'
    })()`

    const openSessionInPageScript = id => `(() => {
      const id = ${JSON.stringify(id)}
      const links = Array.from(document.querySelectorAll('a[href*="/a/chat/s/"]'))
      const link = links.find(item => String(item.getAttribute('href') || '').indexOf(id) !== -1)
      if (link) {
        link.removeAttribute('target')
        link.removeAttribute('rel')
        link.click()
        return 'clicked'
      }
      const nodes = Array.from(document.querySelectorAll('[data-session-id], [data-id]'))
      const node = nodes.find(item =>
        item.getAttribute('data-session-id') === id || item.getAttribute('data-id') === id)
      if (node) {
        node.click()
        return 'clicked'
      }
      return 'none'
    })()`

    const NEW_CHAT_JS = `(() => {
      const matches = text => /新建对话|新对话|新建会话|开启新对话|New chat|Start new chat/i.test(String(text || ''))
      const labelOf = item => [
        item.innerText,
        item.getAttribute('aria-label'),
        item.getAttribute('title'),
        item.getAttribute('data-testid'),
      ].filter(Boolean).join(' ')
      const clickable = Array.from(document.querySelectorAll('button, a, [role="button"], [aria-label], [title]'))
      let target = clickable.find(item => matches(labelOf(item)))
      if (!target) {
        const textNodes = Array.from(document.querySelectorAll('div, span, p'))
        target = textNodes.find(item => item.children.length === 0 && matches(item.textContent))
      }
      if (!target) {
        target = document.querySelector('[class*="new-chat"], [class*="newChat"], [data-testid*="new"]')
      }
      if (!target) return 'none'
      target.removeAttribute('target')
      target.click()
      return 'clicked'
    })()`

    const COMPOSER_STYLE_JS = `(() => {
      if (!document.getElementById('dswc-composer-style')) {
        const style = document.createElement('style')
        style.id = 'dswc-composer-style'
        style.textContent = [
          '[data-dswc-foot-box] { padding: 8px 0 10px !important; margin: 0 !important; border-top: 1px solid rgba(255,255,255,0.055) !important; background: transparent !important; text-align: center !important; }',
          '[data-dswc-foot] { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif !important; font-size: 11px !important; line-height: 1.5 !important; font-weight: 400 !important; color: rgba(255,255,255,0.34) !important; letter-spacing: 0.04em !important; text-align: center !important; }',
          '[data-dswc-foot] * { color: inherit !important; font-size: inherit !important; font-family: inherit !important; }',
          '[data-dswc-conversation] { width: 776px !important; max-width: calc(100% - 16px) !important; margin-left: auto !important; margin-right: auto !important; height: 123px !important; min-height: 123px !important; max-height: 123px !important; box-sizing: border-box !important; }',
          '[data-dswc-conversation] textarea { height: 60px !important; min-height: 60px !important; max-height: 60px !important; }',

        ].join('\\n')
        document.head.appendChild(style)
      }
      const candidates = Array.from(document.querySelectorAll('div, span, p')).filter(element => {
        const text = String(element.textContent || '').trim()
        return text.length > 0 && text.length < 40 && /内容由\\s*AI\\s*生成/.test(text)
      })
      const foot = candidates.sort((a, b) => a.textContent.length - b.textContent.length)[0]
      if (foot) {
        foot.setAttribute('data-dswc-foot', '1')
        const box = foot.parentElement
        if (box) box.setAttribute('data-dswc-foot-box', '1')
      }
      const conversation = window.location.pathname.indexOf('/a/chat/s/') !== -1
      for (const marked of document.querySelectorAll('[data-dswc-conversation]')) {
        marked.removeAttribute('data-dswc-conversation')
      }
      if (conversation) {
        const input = document.querySelector('textarea, [contenteditable="true"]')
        if (input) {
          let card = input
          for (let index = 0; index < 6 && card.parentElement; index += 1) {
            card = card.parentElement
            const cardStyle = getComputedStyle(card)
            if (
              parseFloat(cardStyle.borderRadius) >= 12 &&
              cardStyle.overflow === 'hidden' &&
              card.getBoundingClientRect().width >= 500
            ) {
              card.setAttribute('data-dswc-conversation', '1')
              break
            }
          }
        }
      }
      return foot ? 'styled' : 'none'
    })()`

    const AUTH_STORAGE_KEY = 'dswc.deepseek.session.v1'

    const CAPTURE_AUTH_JS = `(() => {
      try {
        const token = localStorage.getItem('userToken') || ''
        if (!token || /"value"\\s*:\\s*null/.test(token)) return ''
        const appKit = {}
        for (let index = 0; index < localStorage.length; index += 1) {
          const key = localStorage.key(index)
          if (!key) continue
          if (key.indexOf('__appKit_') === 0 || key === 'settingsJwt') {
            appKit[key] = localStorage.getItem(key)
          }
        }
        return JSON.stringify({
          userToken: token,
          appKit,
          cookies: document.cookie || '',
        })
      } catch (error) {
        return ''
      }
    })()`

    const restoreAuthScript = session => `(() => {
      try {
        const payload = ${JSON.stringify(session)}
        if (!payload || !payload.userToken) return 'none'
        if (localStorage.getItem('userToken') === payload.userToken) return 'present'
        localStorage.setItem('userToken', payload.userToken)
        const appKit = payload.appKit || {}
        for (const key of Object.keys(appKit)) {
          try { localStorage.setItem(key, appKit[key]) } catch (error) {}
        }
        if (payload.cookies) {
          for (const part of String(payload.cookies).split(';')) {
            const cookie = part.trim()
            if (!cookie) continue
            try { document.cookie = cookie + '; path=/; max-age=31536000' } catch (error) {}
          }
        }
        return 'restored'
      } catch (error) {
        return 'error'
      }
    })()`

    function readStoredAuth() {
      try {
        const raw = window.localStorage.getItem(AUTH_STORAGE_KEY)
        if (!raw) return null
        const value = JSON.parse(raw)
        if (!value || typeof value !== 'object' || !value.userToken) return null
        return value
      } catch (error) {
        return null
      }
    }

    function writeStoredAuth(session) {
      try {
        window.localStorage.setItem(
          AUTH_STORAGE_KEY,
          JSON.stringify(Object.assign({}, session, { savedAt: Date.now() })),
        )
      } catch (error) {
        /* storage may be disabled; keep the page usable */
      }
    }

    async function syncAuth(view) {
      if (!view || typeof view.executeJavaScript !== 'function') return 'none'
      try {
        const captured = await view.executeJavaScript(CAPTURE_AUTH_JS, true)
        if (captured) {
          const session = JSON.parse(String(captured))
          if (session && session.userToken) {
            writeStoredAuth(session)
            return 'saved'
          }
        }
      } catch (error) {
        /* fall through to a restore attempt */
      }
      const stored = readStoredAuth()
      if (!stored) return 'none'
      try {
        const result = await view.executeJavaScript(restoreAuthScript(stored), true)
        if (result === 'restored' && view.dataset.dswcAuthRestored !== '1') {
          view.dataset.dswcAuthRestored = '1'
          view.reload()
          return 'reloading'
        }
        return result
      } catch (error) {
        return 'error'
      }
    }

    async function applyBranding(view) {
      if (!view || typeof view.executeJavaScript !== 'function') return
      for (const delay of [0, 700, 1600]) {
        if (delay) await new Promise(resolve => setTimeout(resolve, delay))
        try {
          await view.executeJavaScript(BRAND_JS, true)
        } catch {
          return
        }
        try {
          await view.executeJavaScript(COMPOSER_STYLE_JS, true)
        } catch {
          /* the composer may not be mounted yet */
        }
        try {
          await syncAuth(view)
        } catch {
          /* auth restore best effort */
        }
      }
    }

    /**
     * One guarded webview guest. The guest is created only after the desktop
     * bridge issues a lease; the lease is released on unmount.
     */
    function useGuest(url, options) {
      const hostRef = React.useRef(null)
      const viewRef = React.useRef(null)
      const [phase, setPhase] = React.useState('loading')
      const [error, setError] = React.useState('')
      const [attempt, setAttempt] = React.useState(0)
      const onOpenRef = React.useRef(null)
      onOpenRef.current = options && options.onOpen
      const onNavigateRef = React.useRef(null)
      onNavigateRef.current = options && options.onNavigate

      React.useEffect(() => {
        let cancelled = false
        let lease = null
        let detach = null

        const bridge =
          typeof window !== 'undefined' && window.dshDesktop && window.dshDesktop.browser
            ? window.dshDesktop.browser
            : undefined

        if (!bridge) {
          setPhase('unsupported')
          return undefined
        }

        setPhase('loading')
        setError('')

        void (async () => {
          try {
            const reservation = await bridge.acquire(WORKSPACE)
            if (cancelled) {
              await bridge.release(reservation.lease).catch(() => {})
              return
            }

            lease = reservation.lease
            const host = hostRef.current
            if (!host) {
              await bridge.release(lease).catch(() => {})
              lease = null
              return
            }

            const view = document.createElement('webview')
            view.className = 'dswc-webview'
            view.setAttribute('name', lease)
            view.setAttribute('partition', reservation.partition)
            view.setAttribute('allowpopups', '')
            view.setAttribute('src', 'about:blank#' + lease)
            viewRef.current = view

            const listeners = []
            let loaded = false
            let started = false
            const on = (event, handler) => {
              view.addEventListener(event, handler)
              listeners.push(() => view.removeEventListener(event, handler))
            }

            detach = () => {
              for (const off of listeners) off()
              view.remove()
              viewRef.current = null
            }

            const finish = () => {
              if (cancelled) return
              let current = ''
              try {
                current = String(view.getURL() || '')
              } catch {
                current = ''
              }
              if (current.indexOf('http') !== 0) return
              if (!loaded) {
                loaded = true
                setPhase('ready')
              }
              try {
                void view.executeJavaScript(HIDE_SIDEBAR_JS, true).catch(() => {})
              } catch {
                /* the guest may be changing documents */
              }
              void applyBranding(view)
              if (onNavigateRef.current) onNavigateRef.current(current)
            }

            on('dom-ready', () => {
              if (cancelled) return
              try {
                if (
                  String(view.getURL() || '').indexOf('http') === 0 &&
                  typeof view.executeJavaScript === 'function'
                ) {
                  void view.executeJavaScript(HIDE_SIDEBAR_JS, true).catch(() => {})
                }
              } catch {
                /* the guest may be changing documents */
              }
              if (started) return
              started = true
              const currentUserAgent = navigator.userAgent
              const cleanedUserAgent = cleanUserAgent(currentUserAgent)
              if (cleanedUserAgent && cleanedUserAgent !== currentUserAgent) {
                try {
                  view.setUserAgent(cleanedUserAgent)
                } catch {
                  /* older Electron builds may not expose setUserAgent */
                }
              }
              Promise.resolve(view.loadURL(url)).catch(reason => {
                if (cancelled) return
                setError(reason && reason.message ? String(reason.message) : String(reason))
                setPhase('error')
              })
            })
            on('did-finish-load', finish)
            on('did-navigate', finish)
            on('did-navigate-in-page', finish)
            on('did-fail-load', event => {
              if (cancelled) return
              if (event && event.errorCode === -3) return
              if (event && event.isMainFrame === false) return
              const target = String((event && event.validatedURL) || '')
              if (target.indexOf('about:') === 0) return
              const reason = String((event && event.errorDescription) || 'ERR_FAILED')
              setError(target ? reason + ' — ' + target : reason)
              setPhase('error')
            })
            on('render-process-gone', () => {
              if (cancelled) return
              setError('The embedded page process exited.')
              setPhase('error')
            })

            host.appendChild(view)

            const unsubscribe = bridge.onOpenRequested(lease, popup => {
              if (!cancelled && popup && onOpenRef.current) onOpenRef.current(popup)
            })
            listeners.push(unsubscribe)
          } catch (reason) {
            if (cancelled) return
            setError(reason && reason.message ? String(reason.message) : String(reason))
            setPhase('error')
            if (lease) {
              await bridge.release(lease).catch(() => {})
              lease = null
            }
          }
        })()

        return () => {
          cancelled = true
          if (detach) {
            detach()
            detach = null
          }
          if (lease) {
            bridge.release(lease).catch(() => {})
            lease = null
          }
        }
      }, [url, attempt])

      return {
        hostRef,
        viewRef,
        phase,
        error,
        retry: () => setAttempt(value => value + 1),
        navigate: nextUrl => {
          const view = viewRef.current
          if (!view || typeof view.loadURL !== 'function') return
          try {
            Promise.resolve(view.loadURL(nextUrl)).catch(() => {})
          } catch {
            /* the guest may already be gone */
          }
        },
        reload: () => {
          const view = viewRef.current
          if (view && typeof view.reload === 'function') {
            try {
              view.reload()
            } catch {
              /* the guest may already be gone */
            }
          }
        },
      }
    }

    function StatusOverlay({ phase, error, onRetry }) {
      if (phase === 'ready') return null

      const content = []
      if (phase === 'loading') {
        content.push(h('div', { key: 'spinner', className: 'dswc-spinner', 'aria-hidden': true }))
        content.push(h('div', { key: 'label', className: 'dswc-status-title' }, translate('loading')))
      } else if (phase === 'unsupported') {
        content.push(h('div', { key: 'title', className: 'dswc-status-title' }, translate('unsupportedTitle')))
        content.push(h('div', { key: 'hint', className: 'dswc-status-hint' }, translate('unsupportedHint')))
      } else {
        content.push(h('div', { key: 'title', className: 'dswc-status-title' }, translate('errorTitle')))
        content.push(h('div', { key: 'hint', className: 'dswc-status-hint' }, translate('errorHint')))
        if (error) {
          content.push(h('div', { key: 'detail', className: 'dswc-status-detail' }, error))
        }
      }

      if (phase === 'error') {
        content.push(
          h(
            'button',
            { key: 'retry', type: 'button', className: 'dswc-button', onClick: onRetry },
            translate('retry'),
          ),
        )
      }

      return h('div', { className: 'dswc-status', role: 'status' }, content)
    }

    function PopupGuest({ url, onClose }) {
      const guest = useGuest(url, {})
      return h(
        'div',
        { className: 'dswc-popup', role: 'dialog', 'aria-modal': 'true' },
        h(
          'div',
          { className: 'dswc-popup-head' },
          h('span', { className: 'dswc-popup-title' }, translate('popupTitle')),
          h(
            'button',
            {
              type: 'button',
              className: 'dswc-popup-close',
              onClick: onClose,
              'aria-label': translate('close'),
              title: translate('close'),
            },
            '×',
          ),
        ),
        h('div', { className: 'dswc-popup-body', ref: guest.hostRef }),
        h(StatusOverlay, { phase: guest.phase, error: guest.error, onRetry: guest.retry }),
      )
    }

    function ConversationRail({
      sessions,
      state,
      hint,
      activeId,
      selectMode,
      selectedIds,
      deleting,
      onNew,
      onOpen,
      onRefresh,
      onEnterSelect,
      onExitSelect,
      onToggleSelect,
      onSelectAll,
      onDelete,
      onDeleteSelected,
    }) {
      const rows = []
      if (!sessions.length && state === 'loading') {
        rows.push(h('div', { key: 'loading', className: 'dswc-rail-empty' }, translate('loadingHistory')))
      } else if (!sessions.length && state === 'error') {
        rows.push(h('div', { key: 'error', className: 'dswc-rail-empty' }, hint || translate('historyError')))
      } else if (!sessions.length) {
        rows.push(h('div', { key: 'empty', className: 'dswc-rail-empty' }, translate('emptyHistory')))
      } else {
        for (const session of sessions) {
          const selected = selectedIds.indexOf(session.id) !== -1
          const title = session.title || translate('untitled')
          rows.push(
            h(
              'div',
              {
                key: session.id,
                className: 'dswc-session-row',
                'data-active': activeId === session.id ? 'true' : 'false',
                'data-selected': selected ? 'true' : 'false',
              },
              selectMode
                ? h('input', {
                    type: 'checkbox',
                    className: 'dswc-session-check',
                    checked: selected,
                    onChange: () => onToggleSelect(session.id),
                    'aria-label': title,
                  })
                : null,
              h(
                'button',
                {
                  type: 'button',
                  className: 'dswc-session',
                  title,
                  onClick: () => (selectMode ? onToggleSelect(session.id) : onOpen(session)),
                },
                title,
              ),
              !selectMode
                ? h(
                    'button',
                    {
                      type: 'button',
                      className: 'dswc-session-delete',
                      title: translate('delete'),
                      'aria-label': translate('delete'),
                      onClick: event => {
                        event.stopPropagation()
                        onDelete(session)
                      },
                    },
                    '×',
                  )
                : null,
            ),
          )
        }
      }

      return h(
        'aside',
        { className: 'dswc-rail' },
        h(
          'div',
          { className: 'dswc-rail-head' },
          h(DeepSeekWebChatIcon, { size: 20 }),
          h('span', { className: 'dswc-rail-title' }, translate('railTitle')),
        ),
        !selectMode
          ? h(
              'button',
              { type: 'button', className: 'dswc-new', onClick: onNew },
              h('span', { className: 'dswc-new-plus', 'aria-hidden': true }, '+'),
              h('span', {}, translate('newChat')),
            )
          : null,
        selectMode
          ? h(
              'div',
              { className: 'dswc-selectbar' },
              h(
                'label',
                { className: 'dswc-select-all' },
                h('input', {
                  type: 'checkbox',
                  checked: sessions.length > 0 && selectedIds.length === sessions.length,
                  onChange: onSelectAll,
                  disabled: !sessions.length || deleting,
                }),
                h('span', {}, translate('selectAll')),
              ),
              h('span', { className: 'dswc-selected-count' }, translate('selected') + ' ' + selectedIds.length),
              h(
                'button',
                {
                  type: 'button',
                  className: 'dswc-delete-selected',
                  onClick: onDeleteSelected,
                  disabled: !selectedIds.length || deleting,
                },
                deleting ? translate('deleting') : translate('delete'),
              ),
            )
          : null,
        h(
          'div',
          { className: 'dswc-rail-section' },
          h(
            'div',
            { className: 'dswc-rail-label' },
            h('span', null, translate('history')),
            h(
              'button',
              {
                type: 'button',
                className: 'dswc-manage dswc-manage-inline',
                onClick: selectMode ? onExitSelect : onEnterSelect,
                disabled: deleting,
              },
              selectMode ? translate('cancel') : translate('manage'),
            ),
          ),
          h('div', { className: 'dswc-rail-list' }, rows),
        ),
        h(
          'div',
          { className: 'dswc-rail-foot' },
          h('button', { type: 'button', className: 'dswc-refresh', onClick: onRefresh }, translate('refresh')),
        ),
      )
    }

    function DeepSeekWebChatPage() {
      const [popupUrl, setPopupUrl] = React.useState(null)
      const [sessions, setSessions] = React.useState([])
      const [sessionsState, setSessionsState] = React.useState('idle')
      const [historyHint, setHistoryHint] = React.useState('')
      const [activeId, setActiveId] = React.useState(null)
      const [navigating, setNavigating] = React.useState(false)
      const [selectMode, setSelectMode] = React.useState(false)
      const [selectedIds, setSelectedIds] = React.useState([])
      const [deleting, setDeleting] = React.useState(false)
      const [pendingDelete, setPendingDelete] = React.useState(null)
      const guestRef = React.useRef(null)
      const refreshRef = React.useRef(() => {})
      const navigationTimerRef = React.useRef(null)

      const hideSidebar = React.useCallback(() => {
        const current = guestRef.current
        const view = current && current.viewRef.current
        if (!view || typeof view.executeJavaScript !== 'function') return
        try {
          void view.executeJavaScript(HIDE_SIDEBAR_JS, true).catch(() => {})
        } catch {
          /* the guest may be changing documents */
        }
      }, [])

      const beginNavigation = React.useCallback(() => {
        setNavigating(true)
        if (navigationTimerRef.current) window.clearTimeout(navigationTimerRef.current)
        navigationTimerRef.current = window.setTimeout(() => {
          setNavigating(false)
        }, 4000)
      }, [])

      const clickInPage = React.useCallback(async script => {
        const current = guestRef.current
        const view = current && current.viewRef.current
        if (!view || typeof view.executeJavaScript !== 'function') return false
        try {
          return (await view.executeJavaScript(script, true)) === 'clicked'
        } catch {
          return false
        }
      }, [])

      React.useEffect(
        () => () => {
          if (navigationTimerRef.current) window.clearTimeout(navigationTimerRef.current)
        },
        [],
      )

      const refreshSessions = React.useCallback(async () => {
        const current = guestRef.current
        const view = current && current.viewRef.current
        if (!view || typeof view.executeJavaScript !== 'function') return
        hideSidebar()
        setSessionsState('loading')
        setHistoryHint('')
        try {
          await view.executeJavaScript(HISTORY_JS, true)
          let raw = ''
          for (let index = 0; index < 20; index += 1) {
            await new Promise(resolve => setTimeout(resolve, 250))
            try {
              raw = await view.executeJavaScript("window.__dswcHistory || ''")
            } catch {
              raw = ''
            }
            if (raw) break
          }
          if (!raw) throw new Error('history timeout')
          const parsed = JSON.parse(raw)
          if (!parsed || !parsed.ok) {
            throw new Error((parsed && parsed.error) || 'history unavailable')
          }
          setSessions(Array.isArray(parsed.sessions) ? parsed.sessions : [])
          setSessionsState('ready')
          await view.executeJavaScript(HIDE_SIDEBAR_JS, true)
          window.setTimeout(() => {
            try {
              void view.executeJavaScript(HIDE_SIDEBAR_JS)
            } catch {
              /* the guest may already be gone */
            }
          }, 1200)
        } catch (reason) {
          setSessions([])
          setSessionsState('error')
          setHistoryHint(translate('historyError'))
          console.warn('[deepseek-web-chat] history unavailable:', reason)
        }
      }, [hideSidebar])

      refreshRef.current = refreshSessions

      const guest = useGuest(CHAT_URL, {
        onOpen: setPopupUrl,
        onNavigate: url => {
          hideSidebar()
          const match = /\/a\/chat\/s\/([^/?#]+)/.exec(url)
          setActiveId(match ? decodeURIComponent(match[1]) : null)
          window.setTimeout(() => {
            setNavigating(false)
            void refreshRef.current()
          }, 700)
        },
      })
      guestRef.current = guest

      React.useEffect(() => {
        if (guest.phase !== 'ready') return
        void applyBranding(guest.viewRef.current)
        void refreshSessions()
      }, [guest.phase, refreshSessions])

      const openSession = async session => {
        if (!session || !session.id) return
        setActiveId(session.id)
        const clicked = await clickInPage(openSessionInPageScript(session.id))
        if (clicked) return
        beginNavigation()
        guest.navigate('https://chat.deepseek.com/a/chat/s/' + encodeURIComponent(session.id))
      }

      const newChat = async () => {
        setActiveId(null)
        const clicked = await clickInPage(NEW_CHAT_JS)
        if (clicked) return
        beginNavigation()
        guest.navigate(CHAT_URL)
      }

      React.useEffect(() => {
        setSelectedIds(previous => previous.filter(id => sessions.some(session => session.id === id)))
      }, [sessions])

      const toggleSelect = id => {
        setSelectedIds(previous =>
          previous.indexOf(id) === -1 ? previous.concat(id) : previous.filter(item => item !== id),
        )
      }

      const toggleSelectAll = () => {
        setSelectedIds(previous =>
          previous.length === sessions.length ? [] : sessions.map(session => session.id),
        )
      }

      const enterSelectMode = () => {
        setSelectMode(true)
        setSelectedIds([])
      }

      const exitSelectMode = () => {
        setSelectMode(false)
        setSelectedIds([])
      }

      const deleteSessions = async ids => {
        const unique = Array.from(new Set(ids.filter(Boolean)))
        if (!unique.length) return
        const current = guestRef.current
        const view = current && current.viewRef.current
        if (!view || typeof view.executeJavaScript !== 'function') return
        setDeleting(true)
        try {
          await view.executeJavaScript(DELETE_SESSIONS_JS(unique), true)
          let raw = ''
          for (let index = 0; index < 30; index += 1) {
            await new Promise(resolve => setTimeout(resolve, 200))
            try {
              raw = await view.executeJavaScript("window.__dswcDeleteResult || ''")
            } catch {
              raw = ''
            }
            if (raw) break
          }
          if (!raw) throw new Error('delete timeout')
          const parsed = JSON.parse(raw)
          if (!parsed || !parsed.ok) throw new Error('delete failed')
          setSessions(previous => previous.filter(session => unique.indexOf(session.id) === -1))
          setSelectMode(false)
          setSelectedIds([])
          if (unique.indexOf(activeId) !== -1) await newChat()
          await refreshSessions()
        } catch (reason) {
          console.warn('[deepseek-web-chat] delete unavailable:', reason)
          await refreshSessions()
          setHistoryHint(translate('deleteFailed'))
        } finally {
          setDeleting(false)
        }
      }

      const requestDelete = session => {
        if (!session || !session.id) return
        setPendingDelete([session.id])
      }

      const requestDeleteSelected = () => {
        if (!selectedIds.length) return
        setPendingDelete(selectedIds.slice())
      }

      return h(
        'div',
        { className: 'dswc-root' },
        h(ConversationRail, {
          sessions,
          state: sessionsState,
          hint: historyHint,
          activeId,
          selectMode,
          selectedIds,
          deleting,
          onNew: newChat,
          onOpen: openSession,
          onRefresh: () => {
            void refreshSessions()
          },
          onEnterSelect: enterSelectMode,
          onExitSelect: exitSelectMode,
          onToggleSelect: toggleSelect,
          onSelectAll: toggleSelectAll,
          onDelete: requestDelete,
          onDeleteSelected: requestDeleteSelected,
        }),
        h(
          'div',
          { className: 'dswc-main' },
          h('div', { className: 'dswc-host', ref: guest.hostRef }),
          navigating
            ? h(
                'div',
                { className: 'dswc-nav-overlay', 'aria-hidden': true },
                h('div', { className: 'dswc-spinner' }),
                h('span', {}, translate('loading')),
              )
            : null,
          h(StatusOverlay, { phase: guest.phase, error: guest.error, onRetry: guest.retry }),
        ),
        pendingDelete
          ? h(
              'div',
              {
                className: 'dswc-confirm-backdrop',
                role: 'dialog',
                'aria-modal': 'true',
                onClick: () => {
                  if (!deleting) setPendingDelete(null)
                },
              },
              h(
                'div',
                {
                  className: 'dswc-confirm',
                  onClick: event => event.stopPropagation(),
                },
                h(
                  'div',
                  { className: 'dswc-confirm-title' },
                  pendingDelete.length > 1
                    ? translate('deleteSelectedConfirm')
                    : translate('deleteConfirm'),
                ),
                pendingDelete.length > 1
                  ? h(
                      'div',
                      { className: 'dswc-confirm-sub' },
                      translate('selected') + ' ' + pendingDelete.length,
                    )
                  : null,
                h(
                  'div',
                  { className: 'dswc-confirm-actions' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dswc-confirm-cancel',
                      onClick: () => setPendingDelete(null),
                      disabled: deleting,
                    },
                    translate('cancel'),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dswc-confirm-delete',
                      onClick: () => {
                        const ids = pendingDelete
                        setPendingDelete(null)
                        if (ids && ids.length) void deleteSessions(ids)
                      },
                      disabled: deleting,
                    },
                    deleting ? translate('deleting') : translate('delete'),
                  ),
                ),
              ),
            )
          : null,
        popupUrl
          ? h(PopupGuest, {
              url: popupUrl,
              onClose: () => {
                setPopupUrl(null)
                guest.reload()
              },
            })
          : null,
        h('style', {}, CSS),
      )
    }

    function DeepSeekWebChatIcon({ size }) {
      const dimension = typeof size === 'number' ? size : 20
      return h(
        'svg',
        {
          width: dimension,
          height: dimension,
          viewBox: '145.467 11.5215 23.16 17.0435',
          fill: 'currentColor',
          'aria-hidden': true,
        },
        h('path', { d: WHALE_PATH }),
      )
    }

    const CSS = `
.dswc-confirm-backdrop {
  position: absolute;
  inset: 0;
  z-index: 30;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.45);
}
.dswc-confirm {
  width: 320px;
  max-width: calc(100% - 32px);
  padding: 18px;
  border: 1px solid var(--dsw-alias-border-l3, rgba(255, 255, 255, 0.1));
  border-radius: 12px;
  background: #1f2024;
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.42);
  color: var(--dsw-alias-label-primary, #f2f3f5);
}
.dswc-confirm-title {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
}
.dswc-confirm-sub {
  margin-top: 6px;
  color: var(--dsw-alias-label-secondary, #a8a9ad);
  font-size: 12px;
}
.dswc-confirm-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 18px;
}
.dswc-confirm-cancel,
.dswc-confirm-delete {
  height: 30px;
  padding: 0 14px;
  border-radius: 8px;
  font-size: 12px;
  cursor: pointer;
}
.dswc-confirm-cancel {
  border: 1px solid var(--dsw-alias-border-l3, rgba(255, 255, 255, 0.12));
  background: transparent;
  color: var(--dsw-alias-label-primary, #f2f3f5);
}
.dswc-confirm-delete {
  border: 1px solid rgba(255, 107, 107, 0.45);
  background: rgba(255, 107, 107, 0.16);
  color: #ff8a8a;
}
.dswc-confirm-cancel:disabled,
.dswc-confirm-delete:disabled {
  opacity: 0.55;
  cursor: default;
}
.dswc-root {
  position: relative;
  display: flex;
  flex: 1;
  min-width: 0;
  min-height: 0;
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #111111);
  font-family: inherit;
}
.dswc-main {
  position: relative;
  display: flex;
  flex: 1;
  min-width: 0;
  min-height: 0;
}
.dswc-rail {
  box-sizing: border-box;
  display: flex;
  flex: 0 0 236px;
  flex-direction: column;
  gap: 10px;
  width: 236px;
  min-width: 206px;
  padding: 12px 10px 10px;
  overflow: hidden;
  border-right: 1px solid var(--dsw-alias-border-l3, rgba(255, 255, 255, 0.08));
  border-left: 1px solid var(--dsw-alias-border-l3, rgba(255, 255, 255, 0.08));
  background: var(--dsw-specific-sidebar-fill, var(--dsw-alias-bg-base, #17181c));
  color: var(--dsw-alias-label-primary, #f5f5f5);
}
.dswc-rail-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 2px 6px 4px;
}
.dswc-rail-title {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
}
.dswc-manage {
  margin-left: auto;
  padding: 3px 7px;
  border: 1px solid var(--dsw-alias-border-l3, rgba(255, 255, 255, 0.1));
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #999999);
  font: inherit;
  font-size: 11px;
  cursor: pointer;
}
.dswc-manage:hover {
  color: var(--dsw-alias-label-primary, #ffffff);
  background: var(--dsw-alias-fill-tsp-secondary, rgba(255, 255, 255, 0.06));
}
.dswc-manage:disabled {
  opacity: 0.5;
  cursor: default;
}
.dswc-new {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  width: 100%;
  height: 34px;
  padding: 0 10px;
  border: 1px solid var(--dsw-alias-border-l3, rgba(255, 255, 255, 0.1));
  border-radius: 8px;
  background: var(--dsw-alias-fill-tsp-secondary, rgba(255, 255, 255, 0.06));
  color: inherit;
  font: inherit;
  font-size: 13px;
  cursor: pointer;
}
.dswc-new:hover {
  background: var(--dsw-alias-fill-tsp-tertiary, rgba(255, 255, 255, 0.1));
}
.dswc-new-plus {
  font-size: 16px;
  line-height: 1;
}
.dswc-selectbar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 2px 2px 6px;
  font-size: 11px;
  color: var(--dsw-alias-label-secondary, #999999);
}
.dswc-select-all {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  user-select: none;
}
.dswc-selected-count {
  white-space: nowrap;
}
.dswc-delete-selected {
  margin-left: auto;
  padding: 3px 8px;
  border: 1px solid rgba(255, 107, 107, 0.35);
  border-radius: 6px;
  background: rgba(255, 107, 107, 0.08);
  color: #ff8a8a;
  font: inherit;
  font-size: 11px;
  cursor: pointer;
}
.dswc-delete-selected:disabled {
  opacity: 0.45;
  cursor: default;
}
.dswc-rail-section {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 4px;
  min-height: 0;
}
.dswc-rail-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 6px 2px;
  color: var(--dsw-alias-label-secondary, #888888);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
}
.dswc-manage-inline {
  height: 24px;
  padding: 0 8px;
  font-size: 11px;
}
.dswc-rail-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow-y: auto;
  padding-right: 2px;
}
.dswc-session-row {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
}
.dswc-session-row[data-active="true"] .dswc-session,
.dswc-session-row[data-selected="true"] .dswc-session {
  background: var(--dsw-alias-fill-tsp-secondary, rgba(255, 255, 255, 0.1));
}
.dswc-session-check {
  flex: 0 0 auto;
  width: 14px;
  height: 14px;
  margin: 0;
  accent-color: #4d6bfe;
  cursor: pointer;
}
.dswc-session-delete {
  flex: 0 0 auto;
  width: 22px;
  height: 22px;
  padding: 0;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #888888);
  font-size: 15px;
  line-height: 1;
  opacity: 0;
  cursor: pointer;
}
.dswc-session-row:hover .dswc-session-delete,
.dswc-session-row:focus-within .dswc-session-delete {
  opacity: 1;
}
.dswc-session-delete:hover {
  background: rgba(255, 107, 107, 0.12);
  color: #ff8a8a;
}
.dswc-session {
  appearance: none;
  flex: 1;
  min-width: 0;
  width: auto;
  padding: 8px;
  overflow: hidden;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 13px;
  line-height: 1.4;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
}
.dswc-session:hover {
  background: var(--dsw-alias-fill-tsp-secondary, rgba(255, 255, 255, 0.06));
}
.dswc-session[data-active="true"] {
  background: var(--dsw-alias-fill-tsp-secondary, rgba(255, 255, 255, 0.1));
}
.dswc-new:focus-visible,
.dswc-manage:focus-visible,
.dswc-session:focus-visible,
.dswc-session-delete:focus-visible,
.dswc-delete-selected:focus-visible,
.dswc-refresh:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary, #ffffff);
  outline-offset: 3px;
}
.dswc-rail-empty {
  padding: 8px 6px;
  color: var(--dsw-alias-label-secondary, #888888);
  font-size: 12px;
  line-height: 1.6;
}
.dswc-rail-foot {
  display: flex;
  flex: 0 0 auto;
  justify-content: flex-end;
  padding-top: 2px;
}
.dswc-refresh {
  appearance: none;
  padding: 5px 8px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #888888);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.dswc-refresh:hover {
  background: var(--dsw-alias-fill-tsp-secondary, rgba(255, 255, 255, 0.06));
  color: var(--dsw-alias-label-primary, #ffffff);
}
.dswc-host {
  position: absolute;
  inset: 0;
  display: flex;
}
.dswc-webview {
  flex: 1;
  width: 100%;
  height: 100%;
  border: 0;
  background: transparent;
}
.dswc-nav-overlay {
  position: absolute;
  inset: 0;
  z-index: 4;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-secondary, #666666);
  font-size: 13px;
}
.dswc-status {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 32px;
  text-align: center;
  background: var(--dsw-alias-bg-base, #ffffff);
}
.dswc-status-title {
  font-size: 15px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--dsw-alias-label-primary, #111111);
}
.dswc-status-hint {
  max-width: 380px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--dsw-alias-label-secondary, #666666);
}
.dswc-status-detail {
  max-width: 460px;
  font-size: 12px;
  line-height: 1.5;
  color: var(--dsw-alias-label-secondary, #666666);
  word-break: break-word;
}
.dswc-spinner {
  width: 24px;
  height: 24px;
  border: 2px solid var(--dsw-alias-border-l3, #dddddd);
  border-top-color: var(--dsw-alias-label-primary, #111111);
  border-radius: 50%;
  animation: dswc-spin 0.8s linear infinite;
}
@keyframes dswc-spin {
  to { transform: rotate(360deg); }
}
.dswc-button {
  appearance: none;
  margin-top: 4px;
  padding: 7px 16px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: var(--dsw-alias-label-primary, #111111);
  color: var(--dsw-alias-bg-base, #ffffff);
  font: inherit;
  font-size: 13px;
  line-height: 1.4;
  cursor: pointer;
}
.dswc-button:hover { opacity: 0.88; }
.dswc-button:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary, #111111);
  outline-offset: 2px;
}
.dswc-button-secondary {
  background: transparent;
  color: var(--dsw-alias-label-primary, #111111);
  border-color: var(--dsw-alias-border-l3, #dddddd);
}
.dswc-popup {
  position: absolute;
  inset: 0;
  z-index: 30;
  display: flex;
  flex-direction: column;
  background: var(--dsw-alias-bg-base, #ffffff);
}
.dswc-popup-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex: 0 0 auto;
  padding: 6px 10px 6px 14px;
  border-bottom: 1px solid var(--dsw-alias-border-l3, #dddddd);
}
.dswc-popup-title {
  overflow: hidden;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;
  color: var(--dsw-alias-label-primary, #111111);
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dswc-popup-close {
  appearance: none;
  flex: 0 0 auto;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #666666);
  font: inherit;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
}
.dswc-popup-close:hover {
  background: var(--dsw-alias-fill-tsp-secondary, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #111111);
}
.dswc-popup-body {
  position: relative;
  display: flex;
  flex: 1;
  min-height: 0;
}
`

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => {
          const dispose = ctx.locale.register(NS, dictionaries)
          const previous = translate
          translate = ctx.locale.bind(NS)
          return () => {
            translate = previous
            dispose()
          }
        }, 'deepseek-web-chat: dictionaries')

        ctx.slots.inject('main', () =>
          ctx.slots.register(
            {
              name: 'main',
              key: PANEL_ID,
              locale: NS,
            },
            DeepSeekWebChatPage,
          ),
        )

        ctx.slots.inject('sidebar.panellist', () =>
          ctx.slots.register(
            {
              name: 'sidebar.panellist',
              id: PANEL_ID,
              order: 20,
              label: () => translate('panel'),
              locale: NS,
            },
            DeepSeekWebChatIcon,
          ),
        )
      },
    }
  },
})
