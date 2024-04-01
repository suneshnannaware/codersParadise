from flask import Blueprint,render_template
from flask_login import login_required,current_user

views = Blueprint('views', __name__)

@views.route('/')
def home():
    return render_template('home.html',user=current_user)

@views.route('/user')
@login_required
def user():
    return render_template('user.html', user=current_user)

@views.route('/python')
@login_required
def python():
    return render_template('languages/python.html', user=current_user)

@views.route('/java')
@login_required
def java():
    return render_template('languages/java.html', user=current_user)

@views.route('/cpp')
@login_required
def cpp():
    return render_template('languages/cpp.html', user=current_user)

@views.route('/c')
@login_required
def c():
    return render_template('languages/c.html', user=current_user)

@views.route('/ht')
@login_required
def ht():
    return render_template('languages/ht.html', user=current_user)


@views.route('/contact')
def contact():
    return render_template('contact.html',user=current_user)

@views.route('/about')
def about():
    return render_template('about.html',user=current_user)

