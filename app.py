from flask import Flask, request, jsonify
from flask_cors import CORS
from openai import OpenAI
import os

app = Flask(__name__)
CORS(app)

# Configure sua API key
client = OpenAI(
    api_key=os.getenv('OPENAI_API_KEY')
)

@app.route('/modernize', methods=['POST'])
def modernize_code():
    data = request.json
    legacy_code = data.get('code', '')
    
    prompt = f"""
    Analise este código legado e retorne APENAS um JSON válido com:
    
    {{
        "language": "linguagem detectada",
        "functionality": "explicação clara do que este código faz em linguagem simples",
        "businessContext": "contexto empresarial onde este tipo de código é usado",
        "issues": "principais problemas encontrados",
        "modernTech": "tecnologia moderna recomendada", 
        "modernCode": "código modernizado completo",
        "benefits": ["benefício 1", "benefício 2", "benefício 3"]
    }}
    
    Código para analisar:
    {legacy_code}
    """
    
    response = client.chat.completions.create(
        model="gpt-3.5-turbo",
        messages=[{"role": "user", "content": prompt}],
        max_tokens=1500
    )
    
    return jsonify({
        "result": response.choices[0].message.content
    })

if __name__ == '__main__':
    app.run(debug=True)