async function appendHead(data) {
    document.querySelector("head title").textContent = data.title;
    document.querySelector("head meta[name='description']").setAttribute('content', data.description);

  }