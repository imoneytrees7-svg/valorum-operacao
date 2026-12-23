# Remove dados pessoais e rastros da máquina do .xlsx salvo pelo Excel. Uso: limpar_xlsx.py entrada saida titulo
import sys, re, zipfile
ent, sai, titulo = sys.argv[1:4]
titulo = titulo.replace('&', '&amp;').replace('<', '&lt;')
with zipfile.ZipFile(ent) as z, zipfile.ZipFile(sai, 'w', zipfile.ZIP_DEFLATED) as o:
    for i in z.infolist():
        n, d = i.filename, z.read(i.filename)
        if 'printerSettings' in n and n.endswith('.bin'):
            continue
        if n.endswith(('.xml', '.rels')):
            t = d.decode('utf-8')
            if n == 'xl/workbook.xml':   # caminho local da pasta do autor
                t = re.sub(r'<mc:AlternateContent.*?</mc:AlternateContent>', '', t, flags=re.S)
            if n.endswith('.rels'):
                t = re.sub(r'<Relationship [^>]*printerSettings[^>]*/>', '', t)
            if n == '[Content_Types].xml':
                t = re.sub(r'<Default Extension="bin"[^>]*/>', '', t)
            if n.startswith('xl/worksheets/sheet'):
                t = re.sub(r'(<pageSetup[^>]*?) r:id="[^"]*"', r'\1', t)
                # listas e congelamento na forma simples, para outros programas lerem
                t = re.sub(r'<mc:AlternateContent[^>]*>.*?<mc:Fallback>(.*?)</mc:Fallback></mc:AlternateContent>', r'\1', t, flags=re.S)
                t = t.replace('state="frozenSplit"', 'state="frozen"')
            if n == 'docProps/core.xml':
                t = re.sub(r'<dc:creator>.*?</dc:creator>|<dc:creator/>', '', t)
                t = re.sub(r'<cp:lastModifiedBy>.*?</cp:lastModifiedBy>|<cp:lastModifiedBy/>', '', t)
                t = re.sub(r'<dc:title>.*?</dc:title>|<dc:title/>', '', t)
                t = re.sub(r'(<cp:coreProperties[^>]*>)', lambda m: m.group(1) + '<dc:title>' + titulo + '</dc:title>', t, count=1)
            if n == 'docProps/app.xml':
                t = re.sub(r'<Company>.*?</Company>|<Manager>.*?</Manager>', '', t)
            d = t.encode('utf-8')
        o.writestr(zipfile.ZipInfo(n, (2026, 12, 23, 0, 0, 0)), d, zipfile.ZIP_DEFLATED)
