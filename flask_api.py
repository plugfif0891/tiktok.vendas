from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Permite requisições do frontend

# Dados simulados
products = {
    'laptop': {'name': 'FLUX Laptop Pro', 'price': 4999},
    'watch': {'name': 'FLUX Watch', 'price': 1299},
    'phone': {'name': 'FLUX Phone X', 'price': 2799}
}

cart_items = []
contacts = []

@app.route('/api/add_to_cart', methods=['POST'])
def add_to_cart():
    data = request.json
    product_id = data.get('product')
    
    if product_id in products:
        cart_items.append(products[product_id])
        return jsonify({
            'success': True,
            'message': f'{products[product_id]["name"]} adicionado ao carrinho',
            'cart_count': len(cart_items)
        })
    
    return jsonify({'success': False, 'message': 'Produto não encontrado'}), 404

@app.route('/api/contact', methods=['POST'])
def contact():
    data = request.json
    contacts.append(data)
    
    return jsonify({
        'success': True,
        'message': 'Mensagem recebida com sucesso!'
    })

@app.route('/api/cart', methods=['GET'])
def get_cart():
    return jsonify({
        'items': cart_items,
        'total': sum(item['price'] for item in cart_items)
    })

@app.route('/api/products', methods=['GET'])
def get_products():
    return jsonify(products)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
