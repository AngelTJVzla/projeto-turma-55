    (function(){
      var btn = document.getElementById('print-cv');
      if (btn) {
        btn.addEventListener('click', function(){
          window.print();
        });
      }
    })();
