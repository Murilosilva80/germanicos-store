# Usar imagem leve do Nginx
FROM nginx:alpine

# Remove configuração default e copia a nossa
COPY default.conf /etc/nginx/conf.d/default.conf

# Copia os arquivos do site para o diretório web do nginx
COPY . /usr/share/nginx/html

# Expõe a porta padrão
EXPOSE 80

# Comando padrão do nginx já está presente na imagem base (nginx -g 'daemon off;')
