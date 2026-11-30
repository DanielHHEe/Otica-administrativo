import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
} from "react-native";
import { cores, raio } from "./tema";

type Props = {
  titulo: string;
  onPress: () => void;
  tipo?: "primario" | "secundario" | "perigo";
  carregando?: boolean;
  desativado?: boolean;
};

export function Botao({
  titulo,
  onPress,
  tipo = "primario",
  carregando,
  desativado,
}: Props) {
  const bloqueado = desativado || carregando;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={bloqueado}
      activeOpacity={0.7}
      style={[styles.base, estilos[tipo].caixa, bloqueado && { opacity: 0.6 }]}
    >
      {carregando ? (
        <ActivityIndicator color={estilos[tipo].cor} />
      ) : (
        <Text style={[styles.texto, { color: estilos[tipo].cor }]}>
          {titulo}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const estilos = {
  primario: { caixa: { backgroundColor: cores.primaria }, cor: "#FFFFFF" },
  secundario: { caixa: { backgroundColor: "#E5E7EB" }, cor: cores.texto },
  perigo: {
    caixa: { backgroundColor: cores.perigoFundo },
    cor: cores.perigoTexto,
  },
};

const styles = StyleSheet.create({
  base: {
    minHeight: 50,
    paddingHorizontal: 16,
    borderRadius: raio.botao,
    alignItems: "center",
    justifyContent: "center",
  },
  texto: { fontSize: 16, fontWeight: "700" },
});
