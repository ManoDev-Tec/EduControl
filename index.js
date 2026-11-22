import express from "express";

import conexao from "./config/conexao.js";

import Aluno from "./models/Aluno.js";
import Professor from "./models/Professor.js";
import Curso from "./models/Curso.js";

const app = express();

const PORT = process.env.PORT || 3000;

// Configurações do Express
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));



// Página inicial - Dashboard
app.get("/", async (req, res) => {

    try {

        const alunos = await Aluno.countDocuments();
        const professores = await Professor.countDocuments();
        const cursos = await Curso.countDocuments();

        res.render("index", {
            alunos,
            professores,
            cursos
        });

    } catch (erro) {
        res.status(500).send("Erro ao carregar Dashboard");
    }

});

// ==================================
// ROTAS DE ALUNOS
// ==================================

// Listar e pesquisar alunos
app.get("/alunos", async (req, res) => {

    try {

        const busca = req.query.busca || "";

        const alunos = await Aluno.find({
            $or: [
                { nome: { $regex: busca, $options: "i" } },
                { matricula: { $regex: busca, $options: "i" } },
                { email: { $regex: busca, $options: "i" } }
            ]
        }).sort({ nome: 1 });

        res.render("aluno/lst", { alunos, busca });

    } catch (erro) {
        res.status(500).send("Erro ao listar alunos");
    }

});

// Abrir formulário de cadastro
app.get("/alunos/novo", (req, res) => {
    res.render("aluno/add", {
        aluno: null,
        acao: "/alunos",
        erro: null
    });
});

// Salvar aluno
app.post("/alunos", async (req, res) => {

    try {

        const aluno = new Aluno({
            nome: req.body.nome,
            matricula: req.body.matricula,
            email: req.body.email,
            dataNascimento: req.body.dataNascimento,
            ativo: req.body.ativo === "true"
        });

        await aluno.save();

        res.redirect("/alunos");

    } catch (erro) {

        res.status(400).render("aluno/add", {
            aluno: req.body,
            acao: "/alunos",
            erro: erro.code === 11000
                ? "Esta matrícula já está cadastrada."
                : "Não foi possível cadastrar o aluno."
        });

    }

});

// Abrir formulário de edição
app.get("/alunos/editar/:id", async (req, res) => {

    try {

        const aluno = await Aluno.findById(req.params.id);

        if (!aluno) {
            return res.status(404).send("Aluno não encontrado");
        }

        res.render("aluno/add", {
            aluno,
            acao: `/alunos/editar/${aluno._id}`,
            erro: null
        });

    } catch (erro) {
        res.status(400).send("ID de aluno inválido");
    }

});

// Atualizar aluno
app.post("/alunos/editar/:id", async (req, res) => {

    try {

        await Aluno.findByIdAndUpdate(
            req.params.id,
            {
                nome: req.body.nome,
                matricula: req.body.matricula,
                email: req.body.email,
                dataNascimento: req.body.dataNascimento,
                ativo: req.body.ativo === "true"
            },
            { runValidators: true }
        );

        res.redirect("/alunos");

    } catch (erro) {
        res.status(400).send("Erro ao atualizar aluno");
    }

});

// Excluir aluno
app.post("/alunos/excluir/:id", async (req, res) => {

    try {

        await Aluno.findByIdAndDelete(req.params.id);

        res.redirect("/alunos");

    } catch (erro) {
        res.status(400).send("Erro ao excluir aluno");
    }

});

// ==================================
// ROTAS DE PROFESSORES
// ==================================

// Listar e pesquisar professores
app.get("/professores", async (req, res) => {

    try {

        const busca = req.query.busca || "";

        const professores = await Professor.find({
            $or: [
                { nome: { $regex: busca, $options: "i" } },
                { disciplina: { $regex: busca, $options: "i" } }
            ]
        }).sort({ nome: 1 });

        res.render("professor/lst", { professores, busca });

    } catch (erro) {
        res.status(500).send("Erro ao listar professores");
    }

});

// Abrir formulário
app.get("/professores/novo", (req, res) => {
    res.render("professor/add", {
        professor: null,
        acao: "/professores",
        erro: null
    });
});

// Cadastrar professor
app.post("/professores", async (req, res) => {

    try {

        const professor = new Professor({
            nome: req.body.nome,
            cpf: req.body.cpf,
            email: req.body.email,
            disciplina: req.body.disciplina,
            ativo: req.body.ativo === "true"
        });

        await professor.save();

        res.redirect("/professores");

    } catch (erro) {

        res.status(400).render("professor/add", {
            professor: req.body,
            acao: "/professores",
            erro: erro.code === 11000
                ? "Este CPF já está cadastrado."
                : "Erro ao cadastrar professor."
        });

    }

});

// Abrir edição
app.get("/professores/editar/:id", async (req, res) => {

    try {

        const professor = await Professor.findById(req.params.id);

        if (!professor) {
            return res.status(404).send("Professor não encontrado");
        }

        res.render("professor/add", {
            professor,
            acao: `/professores/editar/${professor._id}`,
            erro: null
        });

    } catch (erro) {
        res.status(400).send("ID inválido");
    }

});

// Atualizar professor
app.post("/professores/editar/:id", async (req, res) => {

    try {

        await Professor.findByIdAndUpdate(
            req.params.id,
            {
                nome: req.body.nome,
                cpf: req.body.cpf,
                email: req.body.email,
                disciplina: req.body.disciplina,
                ativo: req.body.ativo === "true"
            },
            { runValidators: true }
        );

        res.redirect("/professores");

    } catch (erro) {
        res.status(400).send("Erro ao atualizar professor");
    }

});

// Excluir professor
app.post("/professores/excluir/:id", async (req, res) => {

    try {

        await Professor.findByIdAndDelete(req.params.id);

        res.redirect("/professores");

    } catch (erro) {
        res.status(400).send("Erro ao excluir professor");
    }

});

// ==================================
// ROTAS DE CURSOS
// ==================================

// Listar e pesquisar cursos
app.get("/cursos", async (req, res) => {

    try {

        const busca = req.query.busca || "";

        const cursos = await Curso.find({
            nome: { $regex: busca, $options: "i" }
        }).sort({ nome: 1 });

        res.render("curso/lst", { cursos, busca });

    } catch (erro) {
        res.status(500).send("Erro ao listar cursos");
    }

});

// Abrir formulário
app.get("/cursos/novo", (req, res) => {
    res.render("curso/add", {
        curso: null,
        acao: "/cursos",
        erro: null
    });
});

// Cadastrar curso
app.post("/cursos", async (req, res) => {

    try {

        const curso = new Curso({
            nome: req.body.nome,
            cargaHoraria: req.body.cargaHoraria,
            descricao: req.body.descricao,
            vagas: req.body.vagas,
            ativo: req.body.ativo === "true"
        });

        await curso.save();

        res.redirect("/cursos");

    } catch (erro) {

        res.status(400).render("curso/add", {
            curso: req.body,
            acao: "/cursos",
            erro: "Erro ao cadastrar curso."
        });

    }

});

// Abrir edição
app.get("/cursos/editar/:id", async (req, res) => {

    try {

        const curso = await Curso.findById(req.params.id);

        if (!curso) {
            return res.status(404).send("Curso não encontrado");
        }

        res.render("curso/add", {
            curso,
            acao: `/cursos/editar/${curso._id}`,
            erro: null
        });

    } catch (erro) {
        res.status(400).send("ID inválido");
    }

});

// Atualizar curso
app.post("/cursos/editar/:id", async (req, res) => {

    try {

        await Curso.findByIdAndUpdate(
            req.params.id,
            {
                nome: req.body.nome,
                cargaHoraria: req.body.cargaHoraria,
                descricao: req.body.descricao,
                vagas: req.body.vagas,
                ativo: req.body.ativo === "true"
            },
            { runValidators: true }
        );

        res.redirect("/cursos");

    } catch (erro) {
        res.status(400).send("Erro ao atualizar curso");
    }

});

// Excluir curso
app.post("/cursos/excluir/:id", async (req, res) => {

    try {

        await Curso.findByIdAndDelete(req.params.id);

        res.redirect("/cursos");

    } catch (erro) {
        res.status(400).send("Erro ao excluir curso");
    }

});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`EduControl funcionando na porta ${PORT}`);
});