 const copyBtn = document.getElementById('copyBtn');
    const textEl = document.getElementById('textToCopy');
    const notif = document.getElementById('copyMsg');

    copyBtn.addEventListener('click', () => {
      const range = document.createRange();
      range.selectNode(textEl);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);

      try {
        document.execCommand('copy');
        notif.classList.add('show');
        setTimeout(() => notif.classList.remove('show'), 2500);
      } catch (err) {
        console.log("Copy failed:", err);
      }

      window.getSelection().removeAllRanges();
    });