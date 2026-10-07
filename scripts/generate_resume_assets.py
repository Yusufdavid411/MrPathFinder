from pathlib import Path
import textwrap

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.shared import Inches, Pt, RGBColor
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import LETTER
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    KeepTogether,
)


OUTPUT_DIR = Path("public/resume")
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

PDF_PATH = OUTPUT_DIR / "david-yusuf-software-developer-resume.pdf"
DOCX_PATH = OUTPUT_DIR / "david-yusuf-software-developer-resume.docx"
TXT_PATH = OUTPUT_DIR / "david-yusuf-software-developer-resume.txt"

INK = "#0f172a"
MIST = "#334155"
AQUA = "#0f766e"
LINE = "#cbd5e1"
PALE = "#f8fafc"


resume = {
    "name": "David Yusuf",
    "title": "Software Developer",
    "location": "Lokoja, Nigeria",
    "email": "yusufdavid411@gmail.com",
    "phone": "08066380823",
    "summary": (
        "Software developer focused on building practical web and mobile products "
        "with clean interfaces, useful backend systems and real-world business workflows. "
        "Currently studying Mathematics at Federal University Lokoja while building "
        "products across education, logistics, ministry and business operations."
    ),
    "experience": [
        {
            "role": "Full Stack Developer",
            "company": "Unique College of Health Science and Technology",
            "period": "May 2026 - Present",
            "summary": (
                "Building a school management and public web platform for institutional "
                "operations, student records and digital visibility."
            ),
            "highlights": [
                "Developed responsive React interfaces for school-facing pages and administrative workflows.",
                "Worked on authentication, role-aware access patterns and structured data flows for school operations.",
                "Built with React, Node.js, Express, PostgreSQL, Prisma, JWT and RBAC concepts.",
            ],
        },
        {
            "role": "Mobile App Developer",
            "company": "EFATA App",
            "period": "2026 - Present",
            "summary": (
                "Developing a Flutter logistics application for truck, tipper, tanker and "
                "goods movement workflows."
            ),
            "highlights": [
                "Designed mobile-first logistics flows for service requests and transport coordination.",
                "Worked with Flutter and Dart to shape a practical cross-platform application experience.",
                "Structured the app direction around usability, transport categories and operational clarity.",
            ],
        },
        {
            "role": "Frontend Developer",
            "company": "EFATA Website",
            "period": "2026",
            "summary": (
                "Built the public EFATA Logistics website with React.js to present services "
                "and create contact pathways for customers."
            ),
            "highlights": [
                "Created responsive service pages for logistics categories and company information.",
                "Focused on clear layout, trust-building content and simple conversion paths.",
                "Built with React.js, Vite, responsive CSS and deployment-ready frontend practices.",
            ],
        },
        {
            "role": "Full Stack Developer",
            "company": "Spirit Life Ekklesia Network",
            "period": "2026 - Present",
            "summary": (
                "Working on digital products for ministry communication, member engagement "
                "and content management."
            ),
            "highlights": [
                "Built reusable frontend components for public-facing ministry pages and content sections.",
                "Worked on dashboard and content-management ideas for sermons, events, programs and updates.",
                "Applied React, Laravel, Flutter, API design and admin workflow thinking across the ecosystem.",
            ],
        },
        {
            "role": "Software Developer",
            "company": "StarTrack",
            "period": "2026 - Present",
            "summary": (
                "Developing a business management application for inventory tracking, seller "
                "monitoring, sales, returns and reports."
            ),
            "highlights": [
                "Designed product flows for inventory, seller activity, reports and return management.",
                "Planned offline-aware business workflows for teams that need reliable day-to-day visibility.",
                "Built around Flutter, Dart, structured data and practical reporting requirements.",
            ],
        },
    ],
    "skills": [
        ("Frontend", "React, Next.js, JavaScript, TypeScript, Vite, HTML, CSS, Tailwind CSS, Sass, Responsive UI"),
        ("Mobile", "Flutter, Dart, Cross-platform apps, Mobile UI, Offline-aware workflows"),
        ("Backend", "Node.js, Express, NestJS, Laravel, REST APIs, Authentication, JWT, RBAC"),
        ("Data", "PostgreSQL, Prisma, SQLite, Data modeling, Reports"),
        ("Tools", "Git, GitHub, Vercel, Render, Firebase, Appwrite, Deployment workflows"),
        ("Product", "UI/UX implementation, Admin dashboards, School systems, Logistics systems, Business tools, AI-assisted development"),
    ],
    "education": [
        ("BSc Mathematics", "Federal University Lokoja", "2024 - Present"),
        ("Software Engineering Program", "ALX Software Engineering", "2023 - Present"),
    ],
    "projects": [
        "Unique College school management platform",
        "EFATA Flutter logistics app",
        "EFATA React.js website",
        "Spirit Life Ekklesia Network web and app ecosystem",
        "StarTrack inventory and business management app",
    ],
}


def build_pdf():
    styles = getSampleStyleSheet()
    styles.add(ParagraphStyle("Name", fontName="Helvetica-Bold", fontSize=25, leading=29, textColor=colors.HexColor(INK), spaceAfter=4))
    styles.add(ParagraphStyle("Role", fontName="Helvetica-Bold", fontSize=11, leading=15, textColor=colors.HexColor(AQUA), spaceAfter=8))
    styles.add(ParagraphStyle("Contact", fontName="Helvetica", fontSize=8.5, leading=11, textColor=colors.HexColor(MIST)))
    styles.add(ParagraphStyle("Section", fontName="Helvetica-Bold", fontSize=10, leading=13, textColor=colors.HexColor(INK), spaceBefore=12, spaceAfter=6))
    styles.add(ParagraphStyle("Body", fontName="Helvetica", fontSize=8.8, leading=12, textColor=colors.HexColor(MIST), alignment=TA_LEFT))
    styles.add(ParagraphStyle("BodyBold", fontName="Helvetica-Bold", fontSize=8.8, leading=12, textColor=colors.HexColor(INK)))
    styles.add(ParagraphStyle("Small", fontName="Helvetica", fontSize=8, leading=11, textColor=colors.HexColor(MIST)))

    doc = SimpleDocTemplate(
        str(PDF_PATH),
        pagesize=LETTER,
        rightMargin=0.55 * inch,
        leftMargin=0.55 * inch,
        topMargin=0.45 * inch,
        bottomMargin=0.45 * inch,
        title="David Yusuf Software Developer Resume",
        author="David Yusuf",
    )

    story = []
    header = [
        [
            Paragraph(resume["name"], styles["Name"]),
            Paragraph(f'{resume["email"]}<br/>{resume["phone"]}<br/>{resume["location"]}', styles["Contact"]),
        ]
    ]
    table = Table(header, colWidths=[4.4 * inch, 2.0 * inch])
    table.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("ALIGN", (1, 0), (1, 0), "RIGHT"),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 8),
        ("LINEBELOW", (0, 0), (-1, -1), 1.2, colors.HexColor(AQUA)),
    ]))
    story.append(table)
    story.append(Paragraph(resume["title"], styles["Role"]))
    story.append(Paragraph(resume["summary"], styles["Body"]))

    story.append(Paragraph("EXPERIENCE", styles["Section"]))
    for item in resume["experience"]:
        parts = [
            Paragraph(f'{item["role"]} - {item["company"]}', styles["BodyBold"]),
            Paragraph(item["period"], styles["Small"]),
            Paragraph(item["summary"], styles["Body"]),
        ]
        for highlight in item["highlights"]:
            parts.append(Paragraph(f"- {highlight}", styles["Body"]))
        story.append(KeepTogether(parts + [Spacer(1, 4)]))

    skill_rows = [[Paragraph("<b>Skills</b>", styles["BodyBold"]), Paragraph("<b>Technologies</b>", styles["BodyBold"])]]
    for group, items in resume["skills"]:
        skill_rows.append([Paragraph(group, styles["BodyBold"]), Paragraph(items, styles["Small"])])
    skills = Table(skill_rows, colWidths=[1.25 * inch, 5.15 * inch], hAlign="LEFT")
    skills.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor(PALE)),
        ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor(LINE)),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 6),
        ("RIGHTPADDING", (0, 0), (-1, -1), 6),
        ("TOPPADDING", (0, 0), (-1, -1), 5),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
    ]))
    story.append(Paragraph("TECHNICAL SKILLS", styles["Section"]))
    story.append(skills)

    story.append(Paragraph("SELECTED PROJECTS", styles["Section"]))
    for project in resume["projects"]:
        story.append(Paragraph(f"- {project}", styles["Body"]))

    story.append(Paragraph("EDUCATION", styles["Section"]))
    for program, institution, period in resume["education"]:
        story.append(Paragraph(f"<b>{program}</b> - {institution} ({period})", styles["Body"]))

    doc.build(story)


def add_docx_heading(document, text):
    p = document.add_paragraph()
    p.paragraph_format.space_before = Pt(12)
    p.paragraph_format.space_after = Pt(4)
    run = p.add_run(text)
    run.bold = True
    run.font.size = Pt(10)
    run.font.color.rgb = RGBColor(15, 23, 42)
    return p


def add_docx_paragraph(document, text, size=9, bold=False):
    p = document.add_paragraph()
    p.paragraph_format.space_after = Pt(3)
    p.paragraph_format.line_spacing = 1.05
    run = p.add_run(text)
    run.bold = bold
    run.font.size = Pt(size)
    run.font.color.rgb = RGBColor(51, 65, 85)
    return p


def build_docx():
    document = Document()
    section = document.sections[0]
    section.top_margin = Inches(0.45)
    section.bottom_margin = Inches(0.45)
    section.left_margin = Inches(0.55)
    section.right_margin = Inches(0.55)

    title = document.add_paragraph()
    title.alignment = WD_ALIGN_PARAGRAPH.LEFT
    title.paragraph_format.space_after = Pt(0)
    run = title.add_run(resume["name"])
    run.bold = True
    run.font.size = Pt(22)
    run.font.color.rgb = RGBColor(15, 23, 42)

    role = document.add_paragraph()
    role.paragraph_format.space_after = Pt(4)
    run = role.add_run(resume["title"])
    run.bold = True
    run.font.size = Pt(10)
    run.font.color.rgb = RGBColor(15, 118, 110)

    contact = document.add_paragraph()
    contact.paragraph_format.space_after = Pt(8)
    contact.add_run(f'{resume["email"]} | {resume["phone"]} | {resume["location"]}').font.size = Pt(8.5)

    add_docx_heading(document, "SUMMARY")
    add_docx_paragraph(document, resume["summary"], size=9)

    add_docx_heading(document, "EXPERIENCE")
    for item in resume["experience"]:
        add_docx_paragraph(document, f'{item["role"]} - {item["company"]}', size=9.5, bold=True)
        add_docx_paragraph(document, item["period"], size=8)
        add_docx_paragraph(document, item["summary"], size=9)
        for highlight in item["highlights"]:
            p = document.add_paragraph(style=None)
            p.paragraph_format.left_indent = Inches(0.18)
            p.paragraph_format.first_line_indent = Inches(-0.12)
            p.paragraph_format.space_after = Pt(2)
            run = p.add_run(f"- {highlight}")
            run.font.size = Pt(8.7)
            run.font.color.rgb = RGBColor(51, 65, 85)

    add_docx_heading(document, "TECHNICAL SKILLS")
    table = document.add_table(rows=1, cols=2)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.style = "Table Grid"
    hdr = table.rows[0].cells
    hdr[0].text = "Area"
    hdr[1].text = "Technologies"
    for group, items in resume["skills"]:
        row = table.add_row().cells
        row[0].text = group
        row[1].text = items
    for row in table.rows:
        for cell in row.cells:
            cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
            for paragraph in cell.paragraphs:
                for run in paragraph.runs:
                    run.font.size = Pt(8)
                    run.font.color.rgb = RGBColor(15, 23, 42)

    add_docx_heading(document, "SELECTED PROJECTS")
    for project in resume["projects"]:
        add_docx_paragraph(document, f"- {project}", size=8.8)

    add_docx_heading(document, "EDUCATION")
    for program, institution, period in resume["education"]:
        add_docx_paragraph(document, f"{program} - {institution} ({period})", size=8.8)

    document.core_properties.author = "David Yusuf"
    document.core_properties.title = "David Yusuf Software Developer Resume"
    document.save(DOCX_PATH)


def build_txt():
    lines = [
        f'{resume["name"]}',
        f'{resume["title"]}',
        f'{resume["email"]} | {resume["phone"]} | {resume["location"]}',
        "",
        "SUMMARY",
        textwrap.fill(resume["summary"], width=88),
        "",
        "EXPERIENCE",
    ]
    for item in resume["experience"]:
        lines += [
            "",
            f'{item["role"]} - {item["company"]}',
            item["period"],
            textwrap.fill(item["summary"], width=88),
        ]
        for highlight in item["highlights"]:
            lines.append(textwrap.fill(f"- {highlight}", width=88, subsequent_indent="  "))
    lines += ["", "TECHNICAL SKILLS"]
    for group, items in resume["skills"]:
        lines.append(f"{group}: {items}")
    lines += ["", "SELECTED PROJECTS"]
    lines.extend([f"- {project}" for project in resume["projects"]])
    lines += ["", "EDUCATION"]
    for program, institution, period in resume["education"]:
        lines.append(f"{program} - {institution} ({period})")
    TXT_PATH.write_text("\n".join(lines) + "\n", encoding="utf-8")


if __name__ == "__main__":
    build_pdf()
    build_docx()
    build_txt()
    print(PDF_PATH)
    print(DOCX_PATH)
    print(TXT_PATH)
