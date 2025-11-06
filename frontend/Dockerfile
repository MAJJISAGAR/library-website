# Simple static server using nginx
FROM nginx:alpine

# Remove default nginx content
RUN rm -rf /usr/share/nginx/html/*

# Copy all files from current directory (frontend/)
COPY . /usr/share/nginx/html/

# Expose default nginx port
EXPOSE 80
