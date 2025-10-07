import { getSingleNews } from '../../services/supabaseService.js';

document.addEventListener('DOMContentLoaded', async () => {
    const newsContainer = document.querySelector('.news-detail-content');

    // Obtener el parámetro "id" de la URL
    const params = new URLSearchParams(window.location.search);
    const newsId = params.get('id');

    if (!newsId) {
        newsContainer.innerHTML = `
            <div class="error-message">
                <i class="fas fa-exclamation-triangle"></i>
                <p>No se especificó ninguna noticia para mostrar.</p>
            </div>
        `;
        return;
    }

    try {
        // Obtener la noticia desde Supabase
        const noticia = await getSingleNews(newsId);

        if (!noticia) {
            newsContainer.innerHTML = `
                <div class="error-message">
                    <i class="fas fa-exclamation-circle"></i>
                    <p>No se encontró la noticia solicitada.</p>
                </div>
            `;
            return;
        }

        // Renderizar la noticia
        newsContainer.innerHTML = `
            <article class="news-detail-article">
                <div class="news-detail-header">
                    <h1 class="news-title">${noticia.titulo}</h1>
                    <span class="news-date">${formatDate(noticia.fecha_publicacion)}</span>
                </div>
                
                <div class="news-detail-image">
                    <img src="${noticia.imagen_url || '/assets/images/placeholder-news.jpg'}" alt="${noticia.titulo}">
                </div>
                
                <div class="news-detail-body">
                    ${noticia.resumen
                ? noticia.resumen
                : '<p>Esta noticia no tiene contenido detallado disponible.</p>'}
                </div>
            </article>
        `;
    } catch (error) {
        console.error('Error al cargar la noticia:', error);
        newsContainer.innerHTML = `
            <div class="error-message">
                <i class="fas fa-exclamation-triangle"></i>
                <p>Ocurrió un error al cargar la noticia. Intenta nuevamente más tarde.</p>
            </div>
        `;
    }
});

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('es-MX', options);
}
