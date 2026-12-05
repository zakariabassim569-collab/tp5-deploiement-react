
import { Routes, Route } from 'react-router-dom';

import NavBar from "./NavBar";
import Home from "./Home";
import NotFound from './NotFound';
import Articles from './Articles';
import ArticleDetail from './ArticleDetail';

function App() {
    return (
        <div className="App">
            <NavBar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/articles" element={<Articles />} />
                <Route
                    path="/articles/:id"
                    element={<ArticleDetail />}
                />
                <Route path="*" element={<NotFound />} />
            </Routes>
            <h1>Mon application est déployée avec Vercel!</h1>
        </div>
    );
}

export default App;
