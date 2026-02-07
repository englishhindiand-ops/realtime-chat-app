from flask import Flask, render_template
from flask_socketio import SocketIO, join_room, send
import os

app = Flask(__name__)
app.config['SECRET_KEY'] = 'secret'

socketio = SocketIO(app, cors_allowed_origins="*")

@app.route('/')
def index():
    return render_template('index.html')

@socketio.on('join')
def handle_join(data):
    join_room(data['room'])
    send(f"{data['user']} joined the chat", to=data['room'])

@socketio.on('message')
def handle_message(data):
    send(
        {
            "user": data['user'],
            "msg": data['msg']
        },
        to=data['room']
    )

if __name__ == "__main__":
    print("SERVER STARTED SUCCESFULLY")
    print("open HTTP://127.0.0.1:5000 in browser")
    port = int(os.environ.get("PORT", 5000))
    socketio.run(app, host="0.0.0.0", port=port)