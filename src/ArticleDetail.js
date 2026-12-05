
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
function ArticleDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [articleTitle, setArticleTitle] = useState('');
    useEffect(() => {
        const timer = setTimeout(() => {
            if (id === '1') {
                setArticleTitle("Titre du premier article");
            }
            else if (id === '2') {
                setArticleTitle("Titre du deuxième article");
            }
        }, 500);
        return () => clearTimeout(timer);
    }, [id]);
    const handleDeleteAndRedirect = () => {

        console.log("Article supprimé !");

        navigate('/articles');
    };
    return (
        <div>
            <h2>Détail de l'article #{id}</h2>

            <p>{articleTitle}</p>

            <button onClick={handleDeleteAndRedirect}>
                Supprimer l'Article
            </button>
        </div>
    );
}
export default ArticleDetail;
