import React, { useState, useMemo } from 'react';
import { Search, FileText, CheckSquare, AlertCircle, ClipboardList, PieChart, Target, CheckCircle2, XCircle, Download, LayoutList, ListChecks } from 'lucide-react';

const rawData = [
  { "CAPÍTULO": "CAPÍTULO I – PUNTOS DE CONTROL GENERALES", "MÓDULO": "Historia y gestión del sitio de producción:", "REQUISITO": "G.1.1.", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "1", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "2", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "3", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "3", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "4", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "REVISAR" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "5", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 2", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "6", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "7", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 3", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "Bioseguridad", "REQUISITO": "G.2.1.1", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "8", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "9", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 4", "OBSERVACIONES": "POE001", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "10", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 5", "OBSERVACIONES": "R001", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "11", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "12", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "G.2.2.1", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "13", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "13", "SUBPREGUNTA (S/A)": "13.1", "ANEXOS": "ANEXO 6", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "13", "SUBPREGUNTA (S/A)": "13.2", "ANEXOS": "ANEXO 6", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "G.2.3.1", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "14", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "14", "SUBPREGUNTA (S/A)": "14.1", "ANEXOS": "ANEXO 7", "OBSERVACIONES": "POE002", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "Gestión del recurso humano y subcontratación ", "REQUISITO": "G.3.2.", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "15", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 8", "OBSERVACIONES": "R003", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "G.3.3.", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "16", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "16", "SUBPREGUNTA (S/A)": "16.1", "ANEXOS": "ANEXO 9", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "Salud", "REQUISITO": "G.4.1.", "NIVEL APLICATIVO": "3", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "17", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO CERTIFICADO", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "18", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 10", "OBSERVACIONES": "POE003/POE004", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "19", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "POE003/POE004", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "Higiene y comportamiento", "REQUISITO": "G.5.1. ", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "20", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 11", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "Equipos, herramientas y utensilios ", "REQUISITO": "G.6.1.1.", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "21", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 12", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "G.6.2.1", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "22", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 13\nANEXO 13.1\nANEXO 13.2", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "Almacenamiento y movilización", "REQUISITO": "G.9.1.", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "23", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "Embalajes, empaques y etiquetas", "REQUISITO": "G.8.1.", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "24", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "24", "SUBPREGUNTA (S/A)": "24.1", "ANEXOS": "ANEXO 14", "OBSERVACIONES": "POE005", "": "" },
  { "CAPÍTULO": "CAPÍTULO II PUNTOS DE CONTROL AGRÍCOLAS", "MÓDULO": "Agua de riego", "REQUISITO": "A.1.1.1.", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "25", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 15\nANEXO 16", "OBSERVACIONES": "POE006\nR005", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "Material de propagación vegetativa", "REQUISITO": "A.2.1.1.", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "26", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "26", "SUBPREGUNTA (S/A)": "26.1", "ANEXOS": "ANEXO 17", "OBSERVACIONES": "R006", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "A.2.3.1.", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "26", "SUBPREGUNTA (S/A)": "26.2", "ANEXOS": "ANEXO 18", "OBSERVACIONES": "R007", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "Gestión de suelo y sustratos", "REQUISITO": "A.3.1.1.", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "27", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 19", "OBSERVACIONES": "POE007", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "A.3.1.2", "NIVEL APLICATIVO": "3", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "28", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 20\nANEXO 20.1", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "A.3.1.3.", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "29", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 21\nANEXO 22", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "Fertilización", "REQUISITO": "A.4.1.", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "30", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 28\nANEXO 28.1", "OBSERVACIONES": "", "": "No" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "A.4.2", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "31", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 29\nANEXO 30", "OBSERVACIONES": "POE008\nR010", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "32", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 31", "OBSERVACIONES": "R002", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "A.4.3.", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "33", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "33", "SUBPREGUNTA (S/A)": "33.1", "ANEXOS": "ANEXO 32", "OBSERVACIONES": "POE009", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "33", "SUBPREGUNTA (S/A)": "33.2", "ANEXOS": "ANEXO 33", "OBSERVACIONES": "R011", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "Protección del cultivo", "REQUISITO": "A.5.1.1.", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "34", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 34\nANEXO 35", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "34", "SUBPREGUNTA (S/A)": "34.1", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "A.5.1.2", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "35", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 36", "OBSERVACIONES": "R012", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "A.5.1.4", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "36", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 37", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "37", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 38", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "A.5.2.1", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "38", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 39\nANEXO 40", "OBSERVACIONES": "POE010", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "38", "SUBPREGUNTA (S/A)": "38.1", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "38", "SUBPREGUNTA (S/A)": "38.2", "ANEXOS": "ANEXO 28.2", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "38", "SUBPREGUNTA (S/A)": "38.3", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "38", "SUBPREGUNTA (S/A)": "38.4", "ANEXOS": "ANEXO 41", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "38", "SUBPREGUNTA (S/A)": "38.5", "ANEXOS": "ANEXO 42", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "A.5.2.2", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "39", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 43", "OBSERVACIONES": "R013", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "Almacenamiento de los plaguicidas, bioplaguicidas y fertilizantes", "REQUISITO": "A.6.1", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "40", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 44", "OBSERVACIONES": "POE011", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "40", "SUBPREGUNTA (S/A)": "40.1", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "40", "SUBPREGUNTA (S/A)": "40.2", "ANEXOS": "ANEXO 3\nANEXO 45", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "A.6.2", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "41", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 46", "OBSERVACIONES": "R014", "": "" },
  { "CAPÍTULO": "CAPÍTULO II PUNTOS DE CONTROL AGRÍCOLAS", "MÓDULO": "Equipos, herramientas y utensilios", "REQUISITO": "E.1.1.", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "42", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 47\nANEXO 48", "OBSERVACIONES": "POES001\nR015", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "Capacitación y Competencias", "REQUISITO": "E.2.1. \nG.3.1.", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "43", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 49", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "43", "SUBPREGUNTA (S/A)": "43.1", "ANEXOS": "ANEXO 31", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "Cosecha / Poscosecha", "REQUISITO": "E.3.1.1", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "44", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "45", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 50", "OBSERVACIONES": "R016", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "46", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "E.4.1.1", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "47", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 51\nANEXO 52", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "E.4.2.1.", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "48", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "48", "SUBPREGUNTA (S/A)": "48.1", "ANEXOS": "ANEXO 53", "OBSERVACIONES": "R017", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "48", "SUBPREGUNTA (S/A)": "48.2", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "E.4.2.2.", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "48", "SUBPREGUNTA (S/A)": "48.3", "ANEXOS": "ANEXO 54", "OBSERVACIONES": "POE012", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "48", "SUBPREGUNTA (S/A)": "48.4", "ANEXOS": "ANEXO 55", "OBSERVACIONES": "POE013", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "Almacenamiento y etiquetado del producto", "REQUISITO": "E.5.1.", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "49", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "49", "SUBPREGUNTA (S/A)": "49.1", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "49", "SUBPREGUNTA (S/A)": "49.2", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "E.5.2.", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "49", "SUBPREGUNTA (S/A)": "49.3", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "49", "SUBPREGUNTA (S/A)": "49.4", "ANEXOS": "ANEXO 56", "OBSERVACIONES": "POE014", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "E.5.3.", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "49", "SUBPREGUNTA (S/A)": "49.5", "ANEXOS": "ANEXO 57", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "Transporte", "REQUISITO": "E.6.1.", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "50", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "50", "SUBPREGUNTA (S/A)": "50.1", "ANEXOS": "ANEXO 58\nANEXO 59", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "50", "SUBPREGUNTA (S/A)": "50.2", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "50", "SUBPREGUNTA (S/A)": "50.3", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "3", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "50", "SUBPREGUNTA (S/A)": "50.4", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "50", "SUBPREGUNTA (S/A)": "50.5", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "CAPÍTULO IV – PUNTOS DE CONTROL COMPLEMENTARIOS", "MÓDULO": "Gestión de residuos/desechos", "REQUISITO": "C.1.1.", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "51", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "52", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "53", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "54", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "55", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "56", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 60\nANEXO 61", "OBSERVACIONES": "POE014", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "Trazabilidad", "REQUISITO": "C.2.1.", "NIVEL APLICATIVO": "3", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "57", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 57", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "58", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 62", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "59", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 63", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "60", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "61", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 64", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "Retirada/recuperación de productos del mercado", "REQUISITO": "C.3.1.", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "62", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "2", "NIVEL AGROCALIDAD": "NCM", "PREGUNTA": "63", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 65", "OBSERVACIONES": "POE023", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "Balance de masa", "REQUISITO": "C.4.1.", "NIVEL APLICATIVO": "1", "NIVEL AGROCALIDAD": "D", "PREGUNTA": "64", "SUBPREGUNTA (S/A)": "", "ANEXOS": "ANEXO 66\nANEXO 67", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "", "NIVEL AGROCALIDAD": "", "PREGUNTA": "65", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "", "NIVEL AGROCALIDAD": "", "PREGUNTA": "66", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" },
  { "CAPÍTULO": "", "MÓDULO": "", "REQUISITO": "", "NIVEL APLICATIVO": "", "NIVEL AGROCALIDAD": "", "PREGUNTA": "67", "SUBPREGUNTA (S/A)": "", "ANEXOS": "", "OBSERVACIONES": "", "": "" }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('detailed'); // 'detailed' | 'requirements'
  const [searchTerm, setSearchTerm] = useState('');
  const [evaluations, setEvaluations] = useState({});
  const [observations, setObservations] = useState({});
  const [empresa, setEmpresa] = useState('NOMBRE DE LA EMPRESA');

  const cleanData = useMemo(() => {
    let currentChapter = "";
    let currentModule = "";
    let currentReq = "";

    const processed = rawData
      .filter(row => row.PREGUNTA || row["SUBPREGUNTA (S/A)"] || row.MÓDULO || row.CAPÍTULO)
      .map((row, idx) => {
        if (row.CAPÍTULO && !row.CAPÍTULO.includes("R00")) currentChapter = row.CAPÍTULO;
        if (row.MÓDULO) currentModule = row.MÓDULO;
        if (row.REQUISITO) currentReq = row.REQUISITO;

        return {
          ...row,
          id: `q-${row.PREGUNTA}-${row["SUBPREGUNTA (S/A)"] || 'base'}-${idx}`,
          displayChapter: row.CAPÍTULO || currentChapter,
          displayModule: row.MÓDULO || currentModule,
          displayReq: currentReq || 'S/R',
          isQuestionRow: !!(row.PREGUNTA || row["SUBPREGUNTA (S/A)"])
        };
      });

    const reqCounts = {};
    processed.forEach(r => {
      if (r.isQuestionRow) {
        reqCounts[r.displayReq] = (reqCounts[r.displayReq] || 0) + 1;
      }
    });

    return processed.map(r => {
      if (!r.isQuestionRow) return r;
      const count = reqCounts[r.displayReq];
      return {
        ...r,
        reqTotalQuestions: count,
        questionWeightPct: (100 / count).toFixed(1)
      };
    });
  }, []);

  const requirementsSummary = useMemo(() => {
    const summary = {};

    cleanData.forEach(row => {
      if (!row.isQuestionRow || row.displayReq === 'S/R') return;

      const req = row.displayReq;
      const status = evaluations[row.id];
      const isNCM = row["NIVEL AGROCALIDAD"] === 'NCM';

      if (!summary[req]) {
        summary[req] = {
          reqCode: req,
          module: row.displayModule,
          chapter: row.displayChapter,
          nivel: isNCM ? 'NCM' : 'D',
          totalQuestions: 0,
          applicable: 0,
          cumple: 0,
          noCumple: 0,
          na: 0,
          pending: 0
        };
      }

      if (isNCM) summary[req].nivel = 'NCM';
      summary[req].totalQuestions++;

      if (status === 'Cumple') {
        summary[req].applicable++;
        summary[req].cumple++;
      } else if (status === 'No Cumple') {
        summary[req].applicable++;
        summary[req].noCumple++;
      } else if (status === 'NA') {
        summary[req].na++;
      } else {
        summary[req].applicable++;
        summary[req].pending++;
      }
    });

    return Object.values(summary).map(req => {
      const evaluatedApplicable = req.cumple + req.noCumple;
      let percent = 0;
      if (evaluatedApplicable > 0) {
        percent = Math.round((req.cumple / evaluatedApplicable) * 100);
      }

      let finalStatus = 'Pendiente';
      if (req.pending === 0) {
        if (percent === 100) finalStatus = 'Cumple Total';
        else if (percent > 0) finalStatus = `Parcial (${percent}%)`;
        else finalStatus = 'No Cumple';
      } else if (evaluatedApplicable > 0) {
        finalStatus = 'En Progreso';
      }

      return { ...req, percent, finalStatus, evaluatedApplicable };
    });
  }, [cleanData, evaluations]);

  const stats = useMemo(() => {
    let ncmReqTotal = 0, ncmReq100 = 0, ncmSumPct = 0;
    let dReqTotal = 0, dReq100 = 0, dSumPct = 0;

    requirementsSummary.forEach(req => {
      if (req.evaluatedApplicable > 0) {
        if (req.nivel === 'NCM') {
          ncmReqTotal++;
          ncmSumPct += req.percent;
          if (req.percent === 100) ncmReq100++;
        } else {
          dReqTotal++;
          dSumPct += req.percent;
          if (req.percent === 100) dReq100++;
        }
      }
    });

    const ncmPct = ncmReqTotal === 0 ? 0 : Math.round(ncmSumPct / ncmReqTotal);
    const dPct = dReqTotal === 0 ? 0 : Math.round(dSumPct / dReqTotal);
    const isNcmPass = ncmPct === 100 && ncmReqTotal > 0;
    const isDPas = dPct >= 75 && dReqTotal > 0;
    const globalTotal = ncmReqTotal + dReqTotal;
    const globalCumple = ncmReq100 + dReq100;
    const globalPct = globalTotal === 0 ? 0 : Math.round((ncmSumPct + dSumPct) / globalTotal);

    return { ncmTotal: ncmReqTotal, ncmCumple: ncmReq100, ncmPct, dTotal: dReqTotal, dCumple: dReq100, dPct, isNcmPass, isDPas, globalTotal, globalCumple, globalPct };
  }, [requirementsSummary]);

  const handleEvaluate = (id, status) => {
    setEvaluations(prev => ({ ...prev, [id]: prev[id] === status ? null : status }));
  };

  const handleObservationChange = (id, text) => {
    setObservations(prev => ({ ...prev, [id]: text }));
  };

  const exportToCSV = () => {
    const headers = ['Capítulo', 'Módulo', 'Requisito', 'Pregunta', 'Subpregunta', 'Nivel Agrocalidad', 'Evaluación', 'Observaciones del Auditor'];
    const csvRows = cleanData
      .filter(row => row.isQuestionRow)
      .map(row => {
        const status = evaluations[row.id] || 'Pendiente';
        const obs = observations[row.id] || '';
        const escapeCsv = (str) => `"${String(str || '').replace(/"/g, '""').replace(/\n/g, ' ')}"`;
        return [escapeCsv(row.displayChapter), escapeCsv(row.displayModule), escapeCsv(row.displayReq), escapeCsv(row.PREGUNTA), escapeCsv(row["SUBPREGUNTA (S/A)"]), escapeCsv(row["NIVEL AGROCALIDAD"]), escapeCsv(status), escapeCsv(obs)].join(',');
      });
    const csvString = "﻿" + [headers.join(','), ...csvRows].join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'resultado_auditoria_agrocalidad.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredDataDetailed = cleanData.filter(row => {
    const searchStr = searchTerm.toLowerCase();
    return (
      (row.displayChapter && row.displayChapter.toLowerCase().includes(searchStr)) ||
      (row.displayModule && row.displayModule.toLowerCase().includes(searchStr)) ||
      (row.displayReq && row.displayReq.toLowerCase().includes(searchStr)) ||
      (row.PREGUNTA && row.PREGUNTA.toString().includes(searchStr)) ||
      (row.OBSERVACIONES && row.OBSERVACIONES.toLowerCase().includes(searchStr))
    );
  });

  const filteredDataRequirements = requirementsSummary.filter(req => {
    const searchStr = searchTerm.toLowerCase();
    return (req.reqCode.toLowerCase().includes(searchStr) || req.module.toLowerCase().includes(searchStr));
  });

  const getNivelBadge = (nivel) => {
    if (nivel === 'NCM') return <span className="px-2 py-1 bg-[#d31f28]/10 text-[#d31f28] text-xs font-bold rounded-full border border-[#d31f28]/30">Mayor (100% Oblig.)</span>;
    if (nivel === 'D') return <span className="px-2 py-1 bg-[#fbb034]/20 text-[#b27b20] text-xs font-bold rounded-full border border-[#fbb034]/40">D (Min. 75%)</span>;
    if (!nivel) return <span className="px-2 py-1 bg-gray-100 text-gray-500 text-xs rounded-full">S/N</span>;
    return <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs font-bold rounded-full">{nivel}</span>;
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <div className="flex h-3 w-full">
        <div className="flex-1 bg-[#1d3b82]"></div>
        <div className="flex-1 bg-[#83b729]"></div>
        <div className="flex-1 bg-[#fbb034]"></div>
        <div className="flex-1 bg-[#d31f28]"></div>
      </div>

      <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-6">

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col md:flex-row items-center justify-between gap-6 border-t-4 border-t-[#1d3b82]">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-[#1d3b82] text-white rounded-lg"><Target size={32} /></div>
            <div>
              <h1 className="text-2xl font-bold text-[#1d3b82]">Auditoría Agrocalidad y BPA</h1>
              <p className="text-slate-500 text-sm">Evalúa los requisitos para determinar certificación</p>
            </div>
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <div className={`flex flex-col items-center justify-center p-4 rounded-xl border ${stats.isDPas ? 'bg-[#83b729]/10 border-[#83b729]/30' : 'bg-slate-50 border-slate-200'} flex-1 md:w-48`}>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Requisitos "D" (Meta: 75%)</span>
              <span className={`text-3xl font-black ${stats.isDPas ? 'text-[#83b729]' : 'text-slate-700'}`}>{stats.dPct}%</span>
              <span className="text-xs text-slate-400 mt-1">{stats.dCumple} de {stats.dTotal} reqs. al 100%</span>
            </div>
            <div className={`flex flex-col items-center justify-center p-4 rounded-xl border ${stats.isNcmPass ? 'bg-[#83b729]/10 border-[#83b729]/30' : 'bg-[#d31f28]/10 border-[#d31f28]/30'} flex-1 md:w-48`}>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Requisitos "NCM" (Meta: 100%)</span>
              <span className={`text-3xl font-black ${stats.isNcmPass ? 'text-[#83b729]' : 'text-[#d31f28]'}`}>{stats.ncmPct}%</span>
              <span className="text-xs text-slate-400 mt-1">{stats.ncmCumple} de {stats.ncmTotal} reqs. al 100%</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex p-1 bg-slate-100 rounded-lg w-full md:w-auto">
            <button onClick={() => setActiveTab('detailed')} className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md text-sm font-semibold transition-all ${activeTab === 'detailed' ? 'bg-white text-[#1d3b82] shadow-sm border border-slate-200' : 'text-slate-500 hover:text-[#1d3b82]'}`}>
              <ListChecks size={18} /> Checklist Detallado
            </button>
            <button onClick={() => setActiveTab('requirements')} className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md text-sm font-semibold transition-all ${activeTab === 'requirements' ? 'bg-white text-[#1d3b82] shadow-sm border border-slate-200' : 'text-slate-500 hover:text-[#1d3b82]'}`}>
              <LayoutList size={18} /> Resumen por Requisitos
            </button>
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <div className="relative flex-grow md:w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input type="text" className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg bg-slate-50 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1d3b82] text-sm" placeholder="Buscar..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
            <button onClick={exportToCSV} className="flex items-center justify-center gap-2 px-4 py-2 bg-[#83b729] hover:bg-[#72a023] text-white rounded-lg text-sm font-medium transition-colors shadow-sm whitespace-nowrap">
              <Download size={18} /> CSV
            </button>
          </div>
        </div>

        {activeTab === 'requirements' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
                <h2 className="text-xl font-bold text-[#1d3b82]">Dictamen de Auditoría</h2>
                <div className="flex items-center gap-2">
                  <label className="text-sm font-medium text-slate-600">Empresa / Finca:</label>
                  <input type="text" value={empresa} onChange={(e) => setEmpresa(e.target.value)} className="border border-slate-300 rounded-md px-3 py-1.5 text-sm focus:ring-[#1d3b82] focus:border-[#1d3b82] font-medium min-w-[250px]" placeholder="Ej. Agrícola San José" />
                </div>
              </div>
              <div className="bg-[#f8fafc] p-5 rounded-lg border border-slate-200 mb-6 text-slate-700 leading-relaxed text-base shadow-inner border-l-4 border-l-[#fbb034]">
                <p className="mb-2">El porcentaje de cumplimiento de <strong className="uppercase">{empresa || 'LA EMPRESA'}</strong> es del <strong className="text-[#1d3b82] text-lg">{stats.globalPct}%</strong> (promedio calculado sobre la columna "% Cumplimiento" de requisitos). El porcentaje mínimo para que la Finca sea considerada para certificación es del <strong>75%</strong>.</p>
                <p>Con este porcentaje de cumplimiento y el análisis de las no conformidades y observaciones reportadas, <strong className="uppercase">{empresa || 'LA EMPRESA'}</strong> <strong className={`text-lg uppercase ${stats.isNcmPass && stats.isDPas ? 'text-[#83b729]' : 'text-[#d31f28]'}`}>{stats.isNcmPass && stats.isDPas ? 'Cumple' : 'NO Cumple'}</strong> con los requisitos mínimos para acceder a la <strong>Certificación de BPAs</strong>.</p>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 text-sm border border-slate-200 rounded-lg">
                  <thead className="bg-[#1d3b82] text-white">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold uppercase tracking-wider">Categoría</th>
                      <th className="px-4 py-3 text-center font-semibold uppercase tracking-wider">Total Evaluado</th>
                      <th className="px-4 py-3 text-center font-semibold uppercase tracking-wider">Cumple</th>
                      <th className="px-4 py-3 text-center font-semibold uppercase tracking-wider">% Obtenido</th>
                      <th className="px-4 py-3 text-center font-semibold uppercase tracking-wider">Meta Requerida</th>
                      <th className="px-4 py-3 text-center font-semibold uppercase tracking-wider">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-100">
                    <tr>
                      <td className="px-4 py-4 font-bold text-slate-800 text-base">Global (Promedio Total)</td>
                      <td className="px-4 py-4 text-center text-base">{stats.globalTotal} <span className="text-xs font-normal text-slate-500 block">requisitos</span></td>
                      <td className="px-4 py-4 text-center text-base">{stats.globalCumple} <span className="text-xs font-normal text-slate-500 block">al 100%</span></td>
                      <td className="px-4 py-4 text-center font-bold text-[#1d3b82] text-base">{stats.globalPct}%</td>
                      <td className="px-4 py-4 text-center text-slate-500">-</td>
                      <td className="px-4 py-4 text-center">{stats.isNcmPass && stats.isDPas ? <span className="px-3 py-1 bg-[#83b729]/10 text-[#5a8019] font-bold rounded-full text-xs border border-[#83b729]/30">CERTIFICABLE</span> : <span className="px-3 py-1 bg-[#d31f28]/10 text-[#d31f28] font-bold rounded-full text-xs border border-[#d31f28]/30">NO CERTIFICABLE</span>}</td>
                    </tr>
                    <tr className="bg-slate-50/50">
                      <td className="px-4 py-4 font-bold text-slate-700">No Conformidad Mayor (NCM)</td>
                      <td className="px-4 py-4 text-center">{stats.ncmTotal} <span className="text-xs font-normal text-slate-500 block">requisitos</span></td>
                      <td className="px-4 py-4 text-center">{stats.ncmCumple} <span className="text-xs font-normal text-slate-500 block">al 100%</span></td>
                      <td className={`px-4 py-4 text-center font-bold text-base ${stats.ncmPct === 100 ? 'text-[#83b729]' : 'text-[#d31f28]'}`}>{stats.ncmPct}%</td>
                      <td className="px-4 py-4 text-center font-mono">100%</td>
                      <td className="px-4 py-4 text-center">{stats.ncmPct === 100 && stats.ncmTotal > 0 ? <span className="flex items-center justify-center gap-1 text-[#83b729] font-bold text-xs"><CheckCircle2 size={16}/> CUMPLE</span> : <span className="flex items-center justify-center gap-1 text-[#d31f28] font-bold text-xs"><XCircle size={16}/> NO CUMPLE</span>}</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-4 font-bold text-slate-700">Desviación (D)</td>
                      <td className="px-4 py-4 text-center">{stats.dTotal} <span className="text-xs font-normal text-slate-500 block">requisitos</span></td>
                      <td className="px-4 py-4 text-center">{stats.dCumple} <span className="text-xs font-normal text-slate-500 block">al 100%</span></td>
                      <td className={`px-4 py-4 text-center font-bold text-base ${stats.dPct >= 75 ? 'text-[#83b729]' : 'text-[#b27b20]'}`}>{stats.dPct}%</td>
                      <td className="px-4 py-4 text-center font-mono">&ge; 75%</td>
                      <td className="px-4 py-4 text-center">{stats.dPct >= 75 && stats.dTotal > 0 ? <span className="flex items-center justify-center gap-1 text-[#83b729] font-bold text-xs"><CheckCircle2 size={16}/> CUMPLE</span> : <span className="flex items-center justify-center gap-1 text-[#b27b20] font-bold text-xs"><XCircle size={16}/> NO CUMPLE</span>}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white shadow-sm border border-slate-200 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 text-sm">
                  <thead className="bg-[#f8fafc] border-b-2 border-[#83b729]">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold text-[#1d3b82] uppercase tracking-wider">Módulo</th>
                      <th className="px-4 py-3 text-center font-semibold text-[#1d3b82] uppercase tracking-wider">Requisito</th>
                      <th className="px-4 py-3 text-center font-semibold text-[#1d3b82] uppercase tracking-wider">Nivel Agr.</th>
                      <th className="px-4 py-3 text-center font-semibold text-[#1d3b82] uppercase tracking-wider">Preguntas (Subs)</th>
                      <th className="px-4 py-3 text-center font-semibold text-[#1d3b82] uppercase tracking-wider">Respuestas Evaluadas</th>
                      <th className="px-4 py-3 text-center font-semibold text-[#1d3b82] uppercase tracking-wider">% Cumplimiento</th>
                      <th className="px-4 py-3 text-center font-semibold text-[#1d3b82] uppercase tracking-wider">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-100">
                    {filteredDataRequirements.length > 0 ? filteredDataRequirements.map((req, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-4 font-medium text-slate-800">{req.module}<div className="text-[10px] text-slate-400 mt-1 uppercase">{req.chapter}</div></td>
                        <td className="px-4 py-4 text-center"><span className="font-mono font-bold text-[#1d3b82] bg-blue-50 px-2 py-1 rounded border border-blue-100">{req.reqCode}</span></td>
                        <td className="px-4 py-4 text-center">{getNivelBadge(req.nivel)}</td>
                        <td className="px-4 py-4 text-center font-bold text-slate-600">{req.totalQuestions}</td>
                        <td className="px-4 py-4 text-center">
                          <div className="flex justify-center gap-2 text-xs">
                            <span className="text-[#83b729] font-bold">{req.cumple} C</span>
                            <span className="text-[#d31f28] font-bold">{req.noCumple} NC</span>
                            <span className="text-slate-500 font-bold">{req.na} N/A</span>
                          </div>
                          {req.pending > 0 && <div className="text-[10px] text-[#fbb034] mt-1 font-medium">Faltan {req.pending} por evaluar</div>}
                        </td>
                        <td className="px-4 py-4 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <div className="w-16 bg-slate-200 rounded-full h-2 overflow-hidden">
                              <div className={`h-2 rounded-full ${req.percent === 100 ? 'bg-[#83b729]' : 'bg-[#fbb034]'}`} style={{ width: `${req.percent}%` }}></div>
                            </div>
                            <span className="font-bold text-slate-700">{req.percent}%</span>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${req.finalStatus === 'Cumple Total' ? 'bg-[#83b729]/10 text-[#5a8019] border border-[#83b729]/30' : req.finalStatus === 'No Cumple' ? 'bg-[#d31f28]/10 text-[#d31f28] border border-[#d31f28]/30' : req.finalStatus.includes('Parcial') ? 'bg-[#fbb034]/20 text-[#b27b20] border border-[#fbb034]/40' : 'bg-slate-100 text-slate-600 border border-slate-200'}`}>{req.finalStatus}</span>
                        </td>
                      </tr>
                    )) : <tr><td colSpan="7" className="px-4 py-12 text-center text-slate-500">No se encontraron requisitos con esa búsqueda.</td></tr>}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'detailed' && (
          <div className="bg-white shadow-sm border border-slate-200 rounded-xl overflow-hidden animate-in fade-in duration-300">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead className="bg-[#f8fafc] border-b-2 border-[#83b729]">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-[#1d3b82] uppercase tracking-wider whitespace-nowrap">Capítulo / Módulo</th>
                    <th className="px-4 py-3 text-center font-semibold text-[#1d3b82] uppercase tracking-wider">Req.</th>
                    <th className="px-4 py-3 text-center font-semibold text-[#1d3b82] uppercase tracking-wider">Pregunta</th>
                    <th className="px-4 py-3 text-center font-semibold text-[#1d3b82] uppercase tracking-wider">Nivel Agr.</th>
                    <th className="px-4 py-3 text-left font-semibold text-[#1d3b82] uppercase tracking-wider min-w-[200px]">Evaluación</th>
                    <th className="px-4 py-3 text-left font-semibold text-[#1d3b82] uppercase tracking-wider min-w-[250px]">Observaciones del Auditor</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-100">
                  {filteredDataDetailed.length > 0 ? filteredDataDetailed.map((row, idx) => {
                    const isNewChapter = row.CAPÍTULO && row.CAPÍTULO.includes("CAPÍTULO");
                    if (!row.isQuestionRow && isNewChapter) {
                      return <tr key={idx} className="bg-[#1d3b82]"><td colSpan="6" className="px-4 py-3 text-left text-sm font-bold text-white uppercase tracking-wider">{row.CAPÍTULO}</td></tr>;
                    }
                    if (!row.isQuestionRow) return null;
                    const status = evaluations[row.id];
                    return (
                      <tr key={row.id} className="hover:bg-blue-50/50 transition-colors">
                        <td className="px-4 py-4">
                          <div className="font-medium text-slate-900">{row.displayModule}</div>
                          {row.OBSERVACIONES && <div className="flex items-center gap-1 text-xs text-slate-500 mt-1"><FileText size={12}/> {row.OBSERVACIONES}</div>}
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`font-mono font-bold ${row.REQUISITO ? 'text-[#1d3b82]' : 'text-slate-400'}`}>{row.displayReq}</span>
                          <div className="text-[10px] text-slate-400 mt-1 bg-slate-100 rounded px-1 inline-block">Vale {row.questionWeightPct}% del req.</div>
                        </td>
                        <td className="px-4 py-4 text-center whitespace-nowrap">
                          <div className="font-bold text-slate-800 text-lg">{row.PREGUNTA}</div>
                          {row["SUBPREGUNTA (S/A)"] && <div className="text-xs text-slate-500">Sub: {row["SUBPREGUNTA (S/A)"]}</div>}
                        </td>
                        <td className="px-4 py-4 text-center whitespace-nowrap">{getNivelBadge(row["NIVEL AGROCALIDAD"])}</td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <button onClick={() => handleEvaluate(row.id, 'Cumple')} className={`flex-1 flex justify-center items-center gap-1 py-1.5 px-2 rounded-md border text-xs font-medium transition-all ${status === 'Cumple' ? 'bg-[#83b729] border-[#83b729] text-white shadow-sm' : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'}`}><CheckCircle2 size={14} /> Cumple</button>
                            <button onClick={() => handleEvaluate(row.id, 'No Cumple')} className={`flex-1 flex justify-center items-center gap-1 py-1.5 px-2 rounded-md border text-xs font-medium transition-all ${status === 'No Cumple' ? 'bg-[#d31f28] border-[#d31f28] text-white shadow-sm' : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'}`}><XCircle size={14} /> No</button>
                            <button onClick={() => handleEvaluate(row.id, 'NA')} className={`flex-1 flex justify-center items-center gap-1 py-1.5 px-2 rounded-md border text-xs font-medium transition-all ${status === 'NA' ? 'bg-slate-600 border-slate-600 text-white shadow-sm' : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'}`}>N/A</button>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <textarea className="w-full text-sm border border-slate-300 rounded-md shadow-sm focus:border-[#1d3b82] focus:ring-[#1d3b82] bg-white placeholder-slate-400 p-2 resize-none transition-colors" rows="2" placeholder="Añadir nota de mejora o hallazgo..." value={observations[row.id] || ''} onChange={(e) => handleObservationChange(row.id, e.target.value)} />
                        </td>
                      </tr>
                    );
                  }) : (
                    <tr><td colSpan="6" className="px-4 py-12 text-center text-slate-500"><div className="flex flex-col items-center justify-center"><AlertCircle size={40} className="text-slate-300 mb-3" /><p className="text-lg font-medium">No se encontraron resultados</p></div></td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
