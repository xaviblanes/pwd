# xaviTIC (PWD)

Entorn lleuger de terminal web efímera amb **Docker-in-Docker (DinD)** aïllat, basat en **DumbTerm**. Ideal per a fer proves ràpides de contenidors des del navegador sense embrutar ni comprometre el sistema amfitrió.

---

## Característiques principals

* **Interfície web minimalista:** Accés directe a una terminal interactiva des del navegador mitjançant WebSockets.
* **Motor Docker aïllat (DinD):** Utilitza un dimoni `docker:dind` independent connectat per xarxa interna, sense compartir el sòcol Docker del servidor real.
* **Sessions 100 % efímeres:** L'emmagatzematge de Docker (`/var/lib/docker`) funciona en memòria RAM (`tmpfs`), de manera que tot desapareix en reiniciar el contenidor.
* **Protecció per PIN:** Accés protegit mitjançant codi numèric configurable.

---

## Requisits previs

* **Docker** i **Docker Compose** instal·lats al servidor o equip local.
* Port `3000` lliure (o el que configures a les variables d'entorn).

---

## Instruccions de desplegament

### 1. Clona el repositori
```bash
git clone https://github.com/xaviblanes/pwd.git
cd pwd
```

### 2. Posa la IP del server
En docker-compose.yml posa en BASE_URL: http://192.168.x.x:3000   la URL pública, la del server

### 3. Construeix i arranca l'entorn
Executa la comanda següent per a compilar la imatge amb el client CLI de Docker i alçar els contenidors en segon pla:
```bash
sudo docker compose up -d --build --force-recreate

```

### 3. Accedeix des del navegador
Obri el navegador i entra a:
```text
http://localhost:3000
```
*(Si l'has desplegat en un servidor remot, substitueix `localhost` per la IP del servidor).*
