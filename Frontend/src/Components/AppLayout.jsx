import { useLocation } from 'react-router-dom';

function AppLayout({ children }) {
    const publicRoutes = ['/'];
    const location = useLocation();

    const isPublicRoute = publicRoutes.includes(location.pathname);

    const containerClassName = isPublicRoute ? 'background-image-layout' : 'default';

    return (
        <div className={`min-vh-100 ${containerClassName}`}>
            {children}
        </div>
    );
}

export default AppLayout;