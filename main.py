from flask import Flask,render_template,jsonify,request,redirect,url_for
class pessoa():
    def __init__(self,usuario,senha):
        self.usuario = usuario
        self.senha = senha
        
app = Flask(__name__)

@app.route('/')
def homepage():
    return render_template('homepage.html')

@app.route('/login', methods=['GET','POST'])
def registro():
    if request.method == 'GET':
        return render_template('login.html')
    dados = request.get_json()
    usuario = dados.get('usuario')
    senha = dados.get('senha')

    p = pessoa(usuario,senha)

    if p.usuario == 'Caua' and p.senha == '1234':
        return jsonify({'status': 'sucesso', 'mensagem': 'Login bem-sucedido'}), 200
    else:
        return jsonify({'status': 'falha', 'mensagem': 'credenciais invalidas'}),400
    

@app.route('/usuario/<nome_usuario>')
def usuario(nome_usuario):
    return render_template('usuario.html',nome_usuario=nome_usuario)
@app.route('/cadastro')
def cadastro():
    return render_template("cadastro.html")

if __name__ == '__main__':
    app.run(debug=True)