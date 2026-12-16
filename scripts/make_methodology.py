"""Build the one-page methodology from the canonical Markdown; pip install reportlab."""
from pathlib import Path
from html import escape
import re
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT

root = Path(__file__).resolve().parents[1]
source = root / 'public/docs/methodology.md'
target = root / 'public/docs/methodology.pdf'
styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name='AtlasTitle', fontName='Times-Roman', fontSize=29, leading=31, textColor=colors.HexColor('#153e46'), spaceAfter=12))
styles.add(ParagraphStyle(name='AtlasBody', fontName='Helvetica', fontSize=9.1, leading=13.3, textColor=colors.HexColor('#344d52'), spaceAfter=10))
styles.add(ParagraphStyle(name='AtlasKicker', fontName='Helvetica-Bold', fontSize=8, leading=12, textColor=colors.HexColor('#527268'), spaceAfter=11))
story = [Paragraph('EVIDENCE ATLAS / ECOAIRE / REF. 44/2026', styles['AtlasKicker']), Paragraph('Methodology', styles['AtlasTitle'])]
for paragraph in source.read_text().split('\n\n'):
    if paragraph.startswith('#'): continue
    text = escape(paragraph.strip()).replace('\n', ' ')
    text = re.sub(r'\*\*(.*?)\*\*', r'<b>\1</b>', text)
    story.append(Paragraph(text, styles['AtlasBody']))

def footer(canvas, doc):
    canvas.setStrokeColor(colors.HexColor('#d3dbcf'))
    canvas.line(43, 40, 552, 40)
    canvas.setFont('Helvetica', 7)
    canvas.setFillColor(colors.HexColor('#5b706b'))
    canvas.drawString(43, 27, 'Propagule pressure across three freshwater studies | 16 December 2026')
    canvas.drawRightString(552, 27, str(doc.page))

SimpleDocTemplate(str(target), pagesize=(595.28,841.89), rightMargin=43,leftMargin=43,topMargin=38,bottomMargin=53, title='Evidence Atlas: one-page methodology',author='Azka Ikramullah; AI assistance disclosed').build(story,onFirstPage=footer,onLaterPages=footer)
print(target)
