# syntax=docker/dockerfile:1

# Comments are provided throughout this file to help you get started.
# If you need more help, visit the Dockerfile reference guide at
# https://docs.docker.com/go/dockerfile-reference/

# Want to help us make this template better? Share your feedback here: https://forms.gle/ybq9Krt8jtBL3iCk7

ARG NODE_VERSION=22.12.0

FROM node:${NODE_VERSION}-alpine AS build

WORKDIR /app

COPY package*.json /app

# Install all dependencies including dev deps
RUN npm install --dev

# Copy the rest of the source files into the image.
COPY / /app

# Expose the port that the application listens on.
EXPOSE 8080
EXPOSE 8081
EXPOSE 8082

# Compile TypeScript to JavaScript
CMD ["npm", "run", "start"]

