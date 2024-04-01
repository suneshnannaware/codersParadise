import os

from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from os import path
from flask_login import login_manager, LoginManager
from dotenv import load_dotenv

load_dotenv(".env")
db = SQLAlchemy()
DB_NAME = 'mywebsite.db'

def create_app():
    app = Flask(__name__)
    # app.config['SECRET_KEY'] = 'codersparadise'
    # app.config['SQLALCHEMY_DATABASE_URI'] = f'sqlite:///{DB_NAME}'

    app.config['SECRET_KEY'] = os.getenv("SECRET_KEY")
    app.config['SQLALCHEMY_DATABASE_URI'] = f'sqlite:///{os.getenv("DB_NAME")}'

    db.init_app(app)


    from .views import views
    from .auth import auth

    app.register_blueprint(
        views, url_prefix='/'
    )
    app.register_blueprint(auth, url_prefix='/')

    from .models import User,Note

    with app.app_context():
        db.create_all()


    login_manager = LoginManager()
    login_manager.login_view = 'auth.signin'
    login_manager.init_app(app)

    @login_manager.user_loader
    def load_user(user_id):
        return User.query.get(int(user_id))

    return app

def create_db(app):
    if not path.exists('website/' + DB_NAME):
        db.create_all(app=app)
        print('Database created successfully')
