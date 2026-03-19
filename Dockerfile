FROM docker.repo-ci.sfera.inno.local/comc-docker/astra/ubi18-1.8.1-jre:21.0.4

ENV LANG=en_US.UTF-8
ENV TZ=Europe/Moscow
ENV JAVA_TOOL_OPTIONS="-Dfile.encoding=UTF-8 -Duser.language=ru -Duser.region=RU"
ENV STATIC_ROOT=/opt/app/dist
ENV PORT=8080

USER root
WORKDIR /opt/app
COPY dist ./dist
COPY server/target/bff-1.0.0.jar ./app.jar
RUN chown -R 1001:1001 /opt/app

USER 1001

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]
