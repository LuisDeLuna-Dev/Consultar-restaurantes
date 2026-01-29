@echo off
echo ========================================
echo   Restaurantes sem Cardapio Online
echo ========================================
echo.
echo Iniciando backend e frontend...
echo.

cd backend
start cmd /k "echo BACKEND && npm run dev"

cd ..\frontend
start cmd /k "echo FRONTEND && npm run dev"

echo.
echo ✓ Backend rodando em: http://localhost:3001
echo ✓ Frontend rodando em: http://localhost:5173
echo.
echo Pressione qualquer tecla para fechar esta janela...
pause > nul
