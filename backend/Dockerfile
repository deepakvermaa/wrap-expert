# Multi-stage Dockerfile for Wrap Expert B2B Backend (Java 21 + Spring Boot 3.3.4)
# Stage 1: Build executable JAR with Maven
FROM maven:3.9.9-eclipse-temurin-21-alpine AS build
WORKDIR /app

COPY pom.xml .
RUN mvn -q -B dependency:go-offline

COPY src ./src
RUN mvn -q -B package -DskipTests

# Stage 2: Lightweight Java 21 runtime tuned for Render Free (512 MB RAM)
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

RUN mkdir -p /app/uploads

COPY --from=build /app/target/*.jar app.jar

ENV SPRING_PROFILES_ACTIVE=prod
ENV PORT=8080
ENV JAVA_TOOL_OPTIONS="-XX:+UseSerialGC -Xms128m -Xmx320m -XX:MaxMetaspaceSize=128m -Djava.security.egd=file:/dev/./urandom"

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "/app/app.jar"]
