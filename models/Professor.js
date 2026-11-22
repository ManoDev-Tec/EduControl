import mongoose from "mongoose";

const professorSchema = new mongoose.Schema({

    nome: {
        type: String,
        required: true
    },

    cpf: {
        type: String,
        required: true,
        unique: true
    },

    email: {
        type: String,
        required: true
    },

    disciplina: {
        type: String,
        required: true
    },

    ativo: {
        type: Boolean,
        required: true,
        default: true
    }

});

const Professor = mongoose.model(
    "Professor",
    professorSchema
);

export default Professor;