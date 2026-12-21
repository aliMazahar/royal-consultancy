from fastapi import APIRouter
from app.schemas.contact import ServiceInfo

router = APIRouter()

SERVICES = [
    {
        "id": "logistics",
        "name": "Logistics Support",
        "title": "Professional Logistics Solutions",
        "description": "End-to-end logistics management for your business needs.",
        "icon": "shipping",
        "services": [
            "Freight Forwarding",
            "Warehousing & Storage",
            "Custom Clearance",
            "Last-Mile Delivery",
            "Supply Chain Management",
        ],
    },
    {
        "id": "education",
        "name": "Education & Tuition Support",
        "title": "Quality Educational Services",
        "description": "Comprehensive tutoring and educational support programs.",
        "icon": "book",
        "services": [
            "K-12 Tutoring",
            "Test Preparation (IELTS/SAT/NEET)",
            "Home Tutoring",
            "Online Classes",
            "Academic Coaching",
        ],
    },
    {
        "id": "trainings",
        "name": "Trainings & Certification",
        "title": "Professional Development Programs",
        "description": "Industry-recognized training and certification courses.",
        "icon": "award",
        "services": [
            "IT Certifications (AWS/Azure/CCNA)",
            "Soft Skills Training",
            "Project Management (PMP)",
            "Six Sigma",
            "Language Training",
        ],
    },
    {
        "id": "catering",
        "name": "Food Catering Assistance",
        "title": "Professional Catering Services",
        "description": "High-quality catering for all your events.",
        "icon": "utensils",
        "services": [
            "Corporate Events Catering",
            "Wedding Catering",
            "Buffet Packages",
            "Dietary Requirements Support",
            "Event Menu Planning",
        ],
    },
    {
        "id": "construction",
        "name": "Civil Construction Projects",
        "title": "Complete Construction Solutions",
        "description": "Professional construction management and execution.",
        "icon": "building",
        "services": [
            "Building Design & Planning",
            "Project Management",
            "Renovation Services",
            "Structural Engineering",
            "Permit & Compliance",
        ],
    },
    {
        "id": "hr-recruitment",
        "name": "HR & Recruitment Support",
        "title": "Human Resources Excellence",
        "description": "Complete HR and recruitment solutions for your organization.",
        "icon": "users",
        "services": [
            "Staffing Solutions",
            "Executive Search",
            "Payroll Management",
            "HR Consulting",
            "Visa & Immigration Assistance",
        ],
    },
    {
        "id": "tax-filing",
        "name": "Income Tax Filing & Assistance",
        "title": "Professional Tax Services",
        "description": "Expert tax filing and financial compliance services.",
        "icon": "file-invoice-dollar",
        "services": [
            "ITR Filing",
            "GST Compliance",
            "TDS Management",
            "Tax Planning",
            "Audit Services",
        ],
    },
    {
        "id": "real-estate",
        "name": "Real-Estate (Buying & Selling)",
        "title": "Premium Real Estate Services",
        "description": "Comprehensive real estate solutions for buyers and sellers.",
        "icon": "home",
        "services": [
            "Residential Properties",
            "Commercial Properties",
            "Rental Management",
            "Property Valuation",
            "Legal Documentation",
        ],
    },
]


@router.get("/services", response_model=list[ServiceInfo])
async def get_services():
    return SERVICES
