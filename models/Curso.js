import mongoose from "mongoose";

const cursoSchema = new mongoose.Schema({

    nome: {
        type: String,
        required: true
    },

    cargaHoraria: {
        type: Number,
        required: true,
        min: 1
    },

    descricao: {
        type: String,
        required: false
    },

    vagas: {
        type: Number,
        required: true,
        min: 1
    },

    ativo: {
        type: Boolean,
        required: true,
        default: true
    }

});

const Curso = mongoose.model("Curso", cursoSchema);

export default Curso;