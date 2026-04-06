// API route for fetching tournaments
export default function handler(req, res) {
    res.status(200).json([{ id: 1, name: 'Tournament 1' }, { id: 2, name: 'Tournament 2' }]);
}