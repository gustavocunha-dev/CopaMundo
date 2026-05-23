import React from "react";
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';

function Jogadores() {
    let img1 = { uri: "https://i.pinimg.com/736x/e0/71/64/e071649e7ffa0eb098bd5c2a16b905e0.jpg" };
    let autor = "Gustavo Ribeiro";
    let data = "22/05/2026";

    return (
        <View style={estilos.fundo}>
            <View style={estilos.cabecalho}>
                <Image source={img1} style={estilos.imagem} />
                <Text style={estilos.titulo}>Jogadores Lendários</Text>
                <Text style={estilos.subTitulo}>Os maiores de todos os tempos</Text>
            </View>
            <ScrollView style={estilos.corpo}>
                <Text style={estilos.secaoTitulo}>⭐ Pelé — Brasil</Text>
                <Text style={estilos.texto}>
                    Considerado o maior jogador de todos os tempos, Pelé é o único
                    jogador a vencer três Copas do Mundo: 1958, 1962 e 1970.
                    Marcou 77 gols pela Seleção Brasileira e é um símbolo eterno
                    do futebol mundial.
                </Text>

                <Text style={estilos.secaoTitulo}>⭐ Diego Maradona — Argentina</Text>
                <Text style={estilos.texto}>
                    Maradona foi o grande nome da Copa de 1986, onde marcou o
                    famoso gol "A mão de Deus" e o eleito o gol do século.
                    Considerado um dos maiores da história, encantou o mundo
                    com sua genialidade e habilidade incomparável.
                </Text>

                <Text style={estilos.secaoTitulo}>⭐ Ronaldo Fenômeno — Brasil</Text>
                <Text style={estilos.texto}>
                    Artilheiro máximo da história das Copas com 15 gols, Ronaldo
                    venceu o torneio em 1994 e 2002. Na final de 2002 contra a
                    Alemanha, marcou dois gols e foi eleito o melhor jogador
                    do torneio.
                </Text>

                <Text style={estilos.secaoTitulo}>⭐ Lionel Messi — Argentina</Text>
                <Text style={estilos.texto}>
                    Messi completou sua trajetória ao vencer a Copa de 2022 no
                    Qatar, sendo eleito o melhor jogador do torneio pela segunda
                    vez. Com 13 gols em Copas, é considerado o melhor jogador
                    da história do futebol por muitos especialistas.
                </Text>

                <Text style={estilos.secaoTitulo}>⭐ Ronaldinho Gaúcho — Brasil</Text>
                <Text style={estilos.texto}>
                    Ronaldinho foi o grande destaque da Copa de 2002 e encantou
                    o mundo com seu futebol alegre e criativo. Vencedor da Copa
                    de 2002, é lembrado por dribles incríveis e gols espetaculares
                    ao longo de toda sua carreira.
                </Text>

                <Text style={estilos.secaoTitulo}>⭐ Kylian Mbappé — França</Text>
                <Text style={estilos.texto}>
                    Mbappé se tornou o segundo jogador mais jovem a marcar em
                    uma final de Copa, em 2018. Com apenas 25 anos, já é
                    considerado um dos maiores da atualidade e promete dominar
                    o futebol mundial por muitos anos.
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

export default Jogadores;