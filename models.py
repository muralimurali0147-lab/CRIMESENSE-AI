from datetime import datetime

from sqlalchemy import Column, DateTime, Float, Integer, String, Text

from database.db import Base


class CrimeIncident(Base):
    __tablename__ = "crime_incidents"

    id = Column(Integer, primary_key=True, index=True)
    case_id = Column(String(32), unique=True, nullable=False)
    crime_type = Column(String(80), nullable=False)
    severity = Column(String(20), nullable=False)
    status = Column(String(30), default="Open")
    location = Column(String(160), nullable=False)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    reported_at = Column(DateTime, default=datetime.utcnow)
    description = Column(Text, default="")
