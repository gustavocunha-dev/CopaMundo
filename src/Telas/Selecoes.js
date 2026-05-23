import React from "react";
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';

function Selecoes() {
    let img1 = { uri: "https://as2.ftcdn.net/v2/jpg/06/17/43/07/1000_F_617430740_HDyX9CwQ5NuA693cH7Qa3BjrBy0UloCz.jpg" };
    let autor = "Gustavo Ribeiro";
    let data = "22/05/2026";

    return (
        <View style={estilos.fundo}>
            <View style={estilos.cabecalho}>
                <Image source={img1} style={estilos.imagem} />
                <Text style={estilos.titulo}>Seleções Famosas</Text>
                <Text style={estilos.subTitulo}>As maiores da história</Text>
            </View>
            <ScrollView style={estilos.corpo}>
                <Text style={estilos.secaoTitulo}>🇧🇷 Brasil — 5 títulos</Text>
                <Text style={estilos.texto}>
                    A Seleção Brasileira é a maior vencedora da Copa do Mundo,
                    com 5 títulos: 1958, 1962, 1970, 1994 e 2002. É o único
                    país a ter participado de todas as edições do torneio.
                    Conhecida pelo futebol arte, encantou o mundo com jogadores
                    como Pelé, Ronaldo e Ronaldinho.
                </Text>

                <Text style={estilos.secaoTitulo}>🇩🇪 Alemanha — 4 títulos</Text>
                <Text style={estilos.texto}>
                    A Alemanha é a segunda maior vencedora com 4 títulos:
                    1954, 1974, 1990 e 2014. Conhecida pela disciplina tática
                    e eficiência, foi a primeira seleção europeia a vencer
                    uma Copa no continente americano, em 2014 no Brasil.
                </Text>

                <Text style={estilos.secaoTitulo}>🇮🇹 Itália — 4 títulos</Text>
                <Text style={estilos.texto}>
                    A Azzurra conquistou 4 títulos mundiais: 1934, 1938, 1982
                    e 2006. Famosa pelo estilo defensivo e organizado, produziu
                    grandes jogadores como Paolo Maldini, Roberto Baggio e
                    Francesco Totti.
                </Text>

                <Text style={estilos.secaoTitulo}>🇦🇷 Argentina — 3 títulos</Text>
                <Text style={estilos.texto}>
                    A Argentina conquistou sua terceira Copa em 2022 no Qatar,
                    com Lionel Messi finalmente levantando o troféu. Os títulos
                    anteriores foram em 1978 e 1986, com o lendário Diego
                    Maradona sendo o grande destaque.
                </Text>

                <Text style={estilos.secaoTitulo}>🇫🇷 França — 2 títulos</Text>
                <Text style={estilos.texto}>
                    A França venceu em 1998, em casa, e em 2018 na Rússia.
                    Com uma geração talentosa liderada por Kylian Mbappé,
                    os Bleus são sempre candidatos ao título nas competições
                    internacionais.
                </Text>
            </ScrollView>
            <View style={estilos.rodape}>
                <Text style={estilos.rodapeTexto}>{autor}</Text>
                <Text style={estilos.rodapeTexto}>{data}</Text>
            </View>
        </View>
    );
}

const estilos = StyleSheet.create({
    fundo: { flex: 1, backgroundColor: '#1b5e20' },
    cabecalho: { backgroundColor: '#fff8e1', alignItems: 'center', padding: 10 },
    imagem: { width: 180, height: 180, borderRadius: 90, borderWidth: 4, borderColor: '#FFD700' },
    titulo: { fontSize: 26, fontWeight: 'bold', color: '#1b5e20', marginTop: 8 },
    subTitulo: { fontSize: 16, color: '#555', marginBottom: 5 },
    corpo: { flex: 1, backgroundColor: '#f1f8e9', padding: 15, margin: 5, borderRadius: 8 },
    secaoTitulo: { fontSize: 18, fontWeight: 'bold', color: '#1b5e20', marginTop: 15, marginBottom: 5 },
    texto: { fontSize: 14, color: '#333', textAlign: 'justify', lineHeight: 22 },
    rodape: { backgroundColor: '#fff8e1', alignItems: 'center', padding: 10 },
    rodapeTexto: { fontSize: 13, color: '#555' },
});

export default Selecoes;