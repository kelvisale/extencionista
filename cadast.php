<?php
    $nome=$_POST['nome'];
    $email=$_POST['email'];
    $telefone=$_POST['telefone'];
    $dat_nascimento=$_POST['dat_nascimento'];
    $peso=$_POST['peso'];
    $altura=$_POST['altura'];
    $senha=$_POST['senha'];
    

    

    $mysqli = new mysqli("localhost", "root", "", "usuario");

    $mysqli->query("INSERT INTO novos (nome,email, telefone, dat_nascimento, peso, altura,  senha, conf_senha) VALUES ('$nome','$email','$telefone',''$dat_nascimento,'$peso',''$altura,'$senha')"); 