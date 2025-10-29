
# Consulta SQL (puedes modificarla)
QUERY="SELECT * FROM usuarios LIMIT 100;"

# Generar HTML con estilo
echo "<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
    <title>Reporte PostgreSQL</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        table { border-collapse: collapse; width: 100%; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; }
        tr:nth-child(even) { background-color: #f9f9f9; }
    </style>
</head>
<body>
    <h1>Reporte de PostgreSQL</h1>
    <p>Generado el $(date)</p>
" > /tmp/reporte.html

# Añadir datos
psql -d mercado -H -c "$QUERY" >> /tmp/reporte.html

# Cerrar HTML
echo "</body></html>" >> /tmp/reporte.html

# Abrir en navegador
open /tmp/reporte.html
