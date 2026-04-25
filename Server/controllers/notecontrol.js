module.exports = {
    // Retrieve all notes from the database
    async getNotes(req, res) {
        try {
            const supabase = req.app.get('supabase');
            const { data, error } = await supabase
                .from('notes')
                .select('*');

            if (error) throw error;
            res.json(data);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Server error: could not retrieve notes' });
        }
    },


    // Create a new note in the database
    async createNote(req, res) {
        try {
            const { title, content } = req.body;
            const supabase = req.app.get('supabase');
            
            const { data, error } = await supabase
                .from('notes')
                .insert([{ title, content }])
                .select();

            if (error) throw error;
            
            console.log("Added successfully")
            console.log(data[0]);
            res.send(data[0]);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Server error: could not create note' });
        }
    },





    // Delete a note from the database by ID
    async deleteNoteById(req, res) {
        try {
            const id = req.params.id;
            const supabase = req.app.get('supabase');
            
            const { error } = await supabase
                .from('notes')
                .delete()
                .eq('id', id);

            if (error) throw error;
            
            res.send({ message: 'Note deleted successfully' });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Server error: could not delete note' });
        }
    },
};
