export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.status(503).json({ error: 'Ce service nécessite le serveur complet et est indisponible dans la démo de présentation.' });
}