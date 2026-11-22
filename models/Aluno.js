import mongoose from "mongoose";

const alunoSchema = new mongoose.Schema({

    nome: {
        type: String,
        required: true
    },

    matricula: {
        type: String,
        required: true,
        unique: true
    },

    email: {
        type: String,
        required: true
    },

    dataNascimento: {
        type: Date,
        required: true
    },

    ativo: {
        type: Boolean,
        required: true,
        default: true
    }

});

const Aluno = mongoose.model("Aluno", alunoSchema);

export default Aluno;