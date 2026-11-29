import './globals.css';
import ContentGuard from './content-guard';
export const metadata = {title:'ACT space — твой следующий шаг',description:'Знакомство с ACT: актуальный формат 2026, секции и калькулятор Composite. Автор — Диас Муратов.'};
export default function Layout({children}) {return <html lang="ru"><body><ContentGuard>{children}</ContentGuard></body></html>}
