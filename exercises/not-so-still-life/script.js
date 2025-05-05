<script>
  $('#lamp').on('click', function() {
    $(this).toggleClass('lamp-on');
  });

  $('#computer').on('click', function() {
    $(this).toggleClass('screen-on');
  });

  $('#chair').on('click', function() {
    $(this).toggleClass('chair-move');
  });
</script>