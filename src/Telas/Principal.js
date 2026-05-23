import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

function Principal({ navigation }) {
    let img1 = { uri: "https://cdn-icons-png.flaticon.com/512/868/868364.png" };
    let autor = "Gustavo Ribeiro";
    let data = "22/05/2026";

    return (
        <View style={estilos.fundo}>

            {/* CABEÇALHO */}
            <View style={estilos.cabecalho}>
                <Image source={img1} style={estilos.imagem} />
                <Text style={estilos.titulo}>Copa do Mundo</Text>
                <Text style={estilos.subTitulo}>O maior evento do futebol</Text>
            </View>

            {/* CORPO */}
            <View style={estilos.corpo}>
                <Text style={estilos.secaoTitulo}>Explore</Text>
                <TouchableOpacity style={estilos.botao}
                    onPress={() => navigation.navigate('Selecoes')}>
                    <Text style={estilos.botaoTexto}>🌍 Seleções Famosas</Text>
                </TouchableOpacity>
                <TouchableOpacity style={estilos.botao}
                    onPress={() => navigation.navigate('Jogadores')}>
                    <Text style={estilos.botaoTexto}>⭐ Jogadores Lendários</Text>
                </TouchableOpacity>
            </View>

            {/* RODAPÉ */}
            <View style={estilos.rodape}>
                <Text style={estilos.rodapeTexto}>{autor}</Text>
                <Text style={estilos.rodapeTexto}>{data}</Text>
            </View>

        </View>
    );
}

const estilos = StyleSheet.create({
    fundo: { flex: 1, backgroundColor: '#a2ada2' },
    cabecalho: { backgroundColor: '#ccc5af', alignItems: 'center', padding: 15 },
    imagem: { width: 180, height: 180, borderRadius: 90, borderWidth: 4, borderColor: '#b8b398' },
    titulo: { fontSize: 28, fontWeight: 'bold', color: '#1b5e20', marginTop: 10 },
    subTitulo: { fontSize: 16, color: '#555', marginBottom: 5 },
    corpo: { flex: 1, backgroundColor: '#f1f8e9', padding: 20, margin: 5, borderRadius: 8, alignItems: 'center' },
    secaoTitulo: { fontSize: 20, fontWeight: 'bold', color: '#1b5e20', marginBottom: 20, marginTop: 10 },
    botao: {
        backgroundColor: '#1b5e20',
        width: '85%',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 12,
        borderWidth: 2,
        borderColor: '#FFD700',
        elevation: 5,
    },
    botaoTexto: { color: '#FFD700', fontSize: 16, fontWeight: 'bold' },
    rodape: { backgroundColor: '#fff8e1', alignItems: 'center', padding: 10 },
    rodapeTexto: { fontSize: 13, color: '#555' },
});

export default Principal;