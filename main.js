$(document).ready(function(){
    $('header button').click(function(){
        $('form').slideDown();
    })

    $('#botaoCan').click(function(){
        $('form').slideUp();
    })

    $('form').on('submit', function(e){
        e.preventDefault();
        const endNovaImg = $('#endereco-img').val();
        const novoItem = $('<li style="display: none"></li>');
        $(`<img src="${endNovaImg}"/>`).appendTo(novoItem);
        $(`<div class="overlay-img-link"/>
            <a href="${endNovaImg}" target="_blanck" title="Clique aqui e veja a imagem em tamanho real.">
                Clique aqui e veja a imagem em tamanho real.
            </a>
        `).appendTo(novoItem);
        $(novoItem).appendTo('ul');
        $(novoItem).fadeIn(1000);
        $('#endereco-img').val('');
    })
})
