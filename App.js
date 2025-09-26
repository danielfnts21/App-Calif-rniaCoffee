import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  Alert,
  Keyboard,
  ScrollView,
  StyleSheet,
  ImageBackground,
  Dimensions,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { MaterialIcons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

// --- Imagens ---
const imagemFundoWelcome = require('./assets/Cafebackground.jpg');
const cafeImagem = require('./assets/Cafebackground.jpg');
const popular1 = require('./assets/Cafebackground.jpg');
const popular2 = require('./assets/Cafebackground.jpg');
const popular3 = require('./assets/Cafebackground.jpg');
const popular4 = require('./assets/Cafebackground.jpg');

// ===============================================================
// TELA 1 - HOME
// ===============================================================
function HomeScreen({ navigation }) {
  return (
    <View style={styles.containerHome}>
      <Text style={styles.textHome}>Califórnia</Text>
      <Text style={styles.textSubHome}>Coffee</Text>
      <TouchableOpacity
        style={styles.customButtonHome}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.buttonTextHome}>
          Avançar para a Próxima Tela Welcome
        </Text>
      </TouchableOpacity>
    </View>
  );
}

// ===============================================================
// TELA 2 - LOGIN
// ===============================================================
function LoginScreen({ navigation }) {
  return (
    <ImageBackground
      source={require('./assets/Cafebackground.jpg')}
      style={styles.backgroundimg}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.titleLogin}>Login</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>CPF</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu CPF"
            placeholderTextColor="#666"
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Senha</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite sua senha"
            placeholderTextColor="#666"
            secureTextEntry
          />
        </View>

        <TouchableOpacity
          style={styles.buttonLogin}
          onPress={() => navigation.navigate('Main')}
        >
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.buttonLogin, styles.secondaryButton]}
          onPress={() => navigation.navigate('Register')}
        >
          <Text style={[styles.buttonText, styles.secondaryButtonText]}>
            Criar Conta
          </Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

// ===============================================================
// TELA 3 - REGISTER
// ===============================================================
export const RegisterScreen = ({ navigation }) => {
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [numero, setNumero] = useState('');
  const [senha, setSenha] = useState('');

  const handleCadastro = () => {
    const nomeLimpo = nome.trim();
    const cpfLimpo = cpf.replace(/\D/g, '');
    const numeroLimpo = numero.replace(/\D/g, '');
    const senhaLimpa = senha.trim();

    if (!nomeLimpo || !cpfLimpo || !numeroLimpo || !senhaLimpa) {
      Alert.alert(
        'Campos obrigatórios!',
        'Por favor, preencha todos os campos para realizar o cadastro.'
      );
      return;
    }

    const partesDoNome = nomeLimpo.split(' ').filter(Boolean);
    const nomeValido =
      partesDoNome.length >= 2 && partesDoNome.every((parte) => parte.length >= 2);

    if (!nomeValido) {
      Alert.alert(
        'Erro no Nome!',
        'Digite seu nome completo (mínimo 2 palavras com nome e sobrenome.).'
      );
      return;
    }

    if (cpfLimpo.length !== 11) {
      Alert.alert('Erro no CPF!', 'O CPF deve conter exatamente 11 números.');
      return;
    }

    if (!/^\d{11}$/.test(numeroLimpo)) {
      Alert.alert(
        'Erro no Número!',
        'O número deve conter o DDD seguido do número, totalizando 11 dígitos.'
      );
      return;
    }

    const simbolos = senha.match(/[^a-zA-Z0-9]/g) || [];
    if (senha.length !== 12 || simbolos.length < 2) {
      Alert.alert(
        'Erro na Senha!',
        'A senha deve conter exatamente 12 caracteres e no mínimo 2 símbolos.'
      );
      return;
    }

    Keyboard.dismiss();
    Alert.alert('Cadastro realizado com sucesso!');
    setNome('');
    setCpf('');
    setNumero('');
    setSenha('');
  };

  return (
    <ImageBackground
      source={imagemFundoWelcome}
      style={styles.backgroundimg}
      resizeMode="cover"
    >
      <View style={styles.overlayCadastro}>
        <View style={styles.formContainer}>
          <Text style={styles.titleCadastro}>Cadastro</Text>

          <View style={styles.inputGroupCadastro}>
            <Text style={styles.inputLabelCadastro}>Nome completo</Text>
            <TextInput
              style={styles.inputCadastro}
              placeholder="Digite seu nome completo"
              placeholderTextColor="#666"
              value={nome}
              onChangeText={setNome}
            />
          </View>

          <View style={styles.inputGroupCadastro}>
            <Text style={styles.inputLabelCadastro}>CPF</Text>
            <TextInput
              style={styles.inputCadastro}
              placeholder="Digite seu CPF"
              placeholderTextColor="#666"
              keyboardType="numeric"
              value={cpf}
              onChangeText={setCpf}
              maxLength={11}
            />
          </View>

          <View style={styles.inputGroupCadastro}>
            <Text style={styles.inputLabelCadastro}>Número</Text>
            <TextInput
              style={styles.inputCadastro}
              placeholder="Digite seu número"
              placeholderTextColor="#666"
              keyboardType="phone-pad"
              value={numero}
              onChangeText={setNumero}
              maxLength={11}
            />
          </View>

          <View style={styles.inputGroupCadastro}>
            <Text style={styles.inputLabelCadastro}>Senha</Text>
            <TextInput
              style={styles.inputCadastro}
              placeholder="Crie uma senha"
              placeholderTextColor="#666"
              secureTextEntry
              value={senha}
              onChangeText={setSenha}
              maxLength={12}
            />
          </View>

          <TouchableOpacity
            style={styles.buttonCadastrar}
            onPress={handleCadastro}
          >
            <Text style={styles.buttonTextCadastro}>Cadastrar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
};

// ===============================================================
// TELA 4 - MAINSCREEN
// ===============================================================
function MainScreen({ navigation }) {
  const [lojaSelecionada, setLojaSelecionada] = useState('Lobis-Coffee');
  const [menuAberto, setMenuAberto] = useState(false);
  const [selectedTab, setSelectedTab] = useState('Home');
  const [activeBebidaIndex, setActiveBebidaIndex] = useState(0);
  const [activeLancheIndex, setActiveLancheIndex] = useState(0);

  const lojas = [
    'California Coffee Copacabana',
    'California Coffee Nova América',
    'California Coffee West Shopping',
  ];

  const bottomTabs = [
    { name: 'Home', icon: 'home' },
    { name: 'Carrinho', icon: 'shopping-cart' },
    { name: 'Loja', icon: 'store' },
    { name: 'Perfil', icon: 'person' },
  ];

  // imagens locais
  const promoImg = require('./assets/Imagepromocao.jpg');
  const graosImg = require('./assets/separadorgraos.jpg');
  const logoImg = require('./assets/Iconecc.jpg');

  const popularesImgs = [
    require('./assets/imagepaodequeijo.jpg'),
    require('./assets/donutsdoce.jpg'),
    require('./assets/cafepopulares.png'),
    require('./assets/Cafebackground.jpg'),
  ];

  const bebidasImgs = [
    require('./assets/Cafebackground.jpg'),
    require('./assets/Cafebackground.jpg'),
    require('./assets/Cafebackground.jpg'),
  ];

  const lanchesImgs = [
    require('./assets/Cafebackground.jpg'),
    require('./assets/Cafebackground.jpg'),
    require('./assets/Cafebackground.jpg'),
  ];

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.headerFigma}>
        <Image source={logoImg} style={styles.logoHeader} />
        <View style={{ flex: 1 }}>
          <TouchableOpacity
            style={styles.rowCenter}
            activeOpacity={0.8}
            onPress={() => setMenuAberto(!menuAberto)}
          >
            <Text style={styles.headerTitle}>{lojaSelecionada}</Text>
            <Text style={styles.arrowDown}>▼</Text>
          </TouchableOpacity>
          <Text style={styles.headerSub}>Av. das Américas, 1500</Text>
        </View>
      </View>

      {/* DROPDOWN */}
      {menuAberto && (
        <View style={styles.dropdownMenu}>
          {lojas.map((loja, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => {
                setLojaSelecionada(loja);
                setMenuAberto(false);
              }}
              style={styles.dropdownTouch}
            >
              <Text style={styles.dropdownItem}>{loja}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* CONTEÚDO ROLÁVEL */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* BANNER */}
        <View style={styles.bannerWrapper}>
          <View style={styles.bannerBackground} />
          <View style={styles.bannerContainer}>
            <Image source={promoImg} style={styles.bannerImage} />
            <View style={styles.promoTag}>
              <Text style={styles.promoTagText}>PROMOÇÃO</Text>
            </View>
          </View>
        </View>

        {/* POPULARES */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Populares</Text>
          <View style={styles.popularesGrid}>
            {popularesImgs.map((img, idx) => (
              <TouchableOpacity
                key={idx}
                style={styles.popularCard}
                onPress={() =>
                  navigation.navigate('Product', {
                    productName:
                      idx === 0
                        ? 'Pão de Queijo'
                        : idx === 1
                        ? 'Donuts Doce'
                        : idx === 2
                        ? 'Café Gelado'
                        : 'Pretzel',
                    productImage: img,
                  })
                }
              >
                <Image source={img} style={styles.popularCardImage} />
                <Text style={styles.popularCardText}>
                  {idx === 0
                    ? 'Pão de Queijo'
                    : idx === 1
                    ? 'Donuts Doce'
                    : idx === 2
                    ? 'Café Gelado'
                    : 'Pretzel'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* SEPARADOR (grãos) */}
        <Image source={graosImg} style={styles.separatorImage} />

        {/* CARROSSEL DE BEBIDAS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Bebidas</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 12 }}
            pagingEnabled
            onScroll={(event) => {
              const index = Math.round(event.nativeEvent.contentOffset.x / 132);
              setActiveBebidaIndex(index);
            }}
            scrollEventThrottle={16}
          >
            {bebidasImgs.map((img, idx) => (
              <View key={idx} style={styles.horizontalCardWrapper}>
                <Image source={img} style={styles.horizontalCard} />
              </View>
            ))}
          </ScrollView>

          {/* Indicadores */}
          <View style={styles.indicatorsContainer}>
            {bebidasImgs.map((_, idx) => (
              <View
                key={idx}
                style={[
                  styles.indicator,
                  idx === activeBebidaIndex
                    ? styles.activeIndicator
                    : styles.inactiveIndicator,
                ]}
              />
            ))}
          </View>
        </View>

        {/* CARROSSEL DE LANCHES */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Lanches</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 12 }}
            pagingEnabled
            onScroll={(event) => {
              const index = Math.round(event.nativeEvent.contentOffset.x / 132);
              setActiveLancheIndex(index);
            }}
            scrollEventThrottle={16}
          >
            {lanchesImgs.map((img, idx) => (
              <View key={idx} style={styles.horizontalCardWrapper}>
                <Image source={img} style={styles.horizontalCard} />
              </View>
            ))}
          </ScrollView>

          {/* Indicadores */}
          <View style={styles.indicatorsContainer}>
            {bebidasImgs.map((_, idx) => (
              <View
                key={idx}
                style={[
                  styles.indicator,
                  idx === activeBebidaIndex
                    ? styles.activeIndicator
                    : styles.inactiveIndicator,
                ]}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      {/* MENU INFERIOR */}
      <View style={styles.bottomMenu}>
        {bottomTabs.map((tab) => (
          <TouchableOpacity
            key={tab.name}
            style={styles.bottomButton}
            onPress={() => setSelectedTab(tab.name)}
          >
            <MaterialIcons
              name={tab.icon}
              size={28}
              color={selectedTab === tab.name ? '#ffcc00' : '#fff'}
            />
            <Text
              style={[
                styles.bottomButtonText,
                { color: selectedTab === tab.name ? '#ffcc00' : '#fff' },
              ]}
            >
              {tab.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

// ===============================================================
// PRODUCT SCREEN
// ===============================================================
export function ProductScreen({ route, navigation }) {
  const { productName, productImage, price = 0, description = 'Delicioso produto!' } = route.params || {};
  const [quantity, setQuantity] = useState(1);
  const [selectedTab, setSelectedTab] = useState('Home');

  const bottomTabs = [
    { name: 'Home', icon: 'home' },
    { name: 'Carrinho', icon: 'shopping-cart' },
    { name: 'Loja', icon: 'store' },
    { name: 'Perfil', icon: 'person' },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* BOTÃO DE VOLTAR */}
      <TouchableOpacity 
        style={styles.backButton} 
        onPress={() => navigation.goBack()}
      >
        <MaterialIcons name="arrow-back" size={24} color="#fff" />
      </TouchableOpacity>

      <ScrollView contentContainerStyle={{ paddingBottom: 100, paddingTop: 0 }}>
        {/* CONTEÚDO DA TELA */}
        <View style={styles.topGray}>
          <View style={styles.imageWrapper}>
            <Image source={productImage} style={styles.productImage} />
          </View>
        </View>

        <View style={styles.bottomWhite}>
          <View style={styles.nameRow}>
            <Text style={styles.productName}>{productName}</Text>
            <View style={styles.quantitySelector}>
              <TouchableOpacity onPress={() => setQuantity(quantity > 1 ? quantity - 1 : 1)} style={styles.quantityButton}>
                <Text style={styles.quantityButtonText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.quantityText}>{quantity}</Text>
              <TouchableOpacity onPress={() => setQuantity(quantity + 1)} style={styles.quantityButton}>
                <Text style={styles.quantityButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.productPrice}>R$ {price.toFixed(2)}</Text>
          <Text style={styles.description}>{description}</Text>

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => Alert.alert('Pedido Adicionado', {quantity},{productName})}
          >
            <Text style={styles.addButtonText}>Adicionar Pedido</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* MENU INFERIOR */}
      <View style={styles.bottomMenu}>
        {bottomTabs.map((tab) => (
          <TouchableOpacity key={tab.name} style={styles.bottomButton} onPress={() => setSelectedTab(tab.name)}>
            <MaterialIcons name={tab.icon} size={28} color={selectedTab === tab.name ? '#ffcc00' : '#fff'} />
            <Text style={[styles.bottomButtonText, { color: selectedTab === tab.name ? '#ffcc00' : '#fff' }]}>
              {tab.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

// ===============================================================
// STACK NAVIGATOR
// ===============================================================
const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#6200ee' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ title: 'Boas-Vindas tela Login' }}
        />
        <Stack.Screen
          name="Register"
          component={RegisterScreen}
          options={{ title: 'Cadastro' }}
        />
        <Stack.Screen
          name="Main"
          component={MainScreen}
          options={{ title: 'Boas-Vindas Tela Principal' }}
        />
        <Stack.Screen
          name="Product"
          component={ProductScreen}
          options={{ headerShown: false }} // remove o header padrão
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}

// ===============================================================
// ESTILOS
// ===============================================================
const styles = StyleSheet.create({
  containerHome: {
    flex: 1,
    backgroundColor: '#900020',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },

  textHome: {
    color: '#fff',
    padding: 5,
    fontSize: 40,
    fontFamily: 'sans-serif',
  },

  textSubHome: {
    color: '#fff',
    fontSize: 40,
    marginBottom: 30,
  },

  buttonTextHome: {
    backgroundColor: '#000000',
    color: '#fff',
    paddingVertical: 25,
    paddingHorizontal: 25,
    borderRadius: 8,
    marginTop: 7,
    textAlign: 'center',
  },

  customButtonHome: { 
    marginTop: 20,
  },

  // Tela Login

  titleLogin:{
   fontSize: 40,
   color: '#fff',
   marginBottom: 40,

 },

  backgroundimg: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: " rgba(0,0,0,0.10)"
    
  },


  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 60,
    paddingTop: 155,
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
  },


  inputGroup: {
     width: '100%',
     marginBottom: 20
  },

  inputLabel: {
     color: '#fff', 
     fontSize: 16, 
     marginBottom: 5, 
     fontWeight: 'bold' 
  },

  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 10,
    fontSize: 16,
    color: '#000',
  },


  buttonLogin: {
    borderRadius: 8,
    width: '100%',
    paddingVertical: 10,
    alignItems: 'center',
    marginTop: 30,
    backgroundColor: '#900020',
  },


  buttonText: { 
    fontSize: 16, 
    color: '#fff' 
  },


  secondaryButton: {
     backgroundColor: '#120a8f',
      marginTop: 20 ,
  },


  secondaryButtonText: {
     color: '#fff' ,
  },

  // TELA CADASTRO 


  overlayCadastro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 30,
    paddingTop: 80,
  },


  formContainer: {
    backgroundColor: 'rgba(255,255,255,0.85)',
    padding: 25,
    borderRadius: 12,
    width: '100%',
    minHeight: 520,
    alignItems: 'center',
  },


  titleCadastro: {
    fontSize: 52,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 25,
  },


  inputGroupCadastro: { 
    width: '100%', 
    marginBottom: 15, 
  },



  inputLabelCadastro: { 
    color: '#000', 
    fontSize: 15, 
    marginBottom: 5, 
    fontWeight: 'bold', 
  },



  inputCadastro: {
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 10,
    fontSize: 16,
    color: '#000',
    borderWidth: 1,
    borderColor: '#ccc',
  },


  buttonCadastrar: {
    borderRadius: 8,
    width: '100%',
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 20,
    backgroundColor: '#900020',
  },


  buttonTextCadastro: { 
    fontSize: 16, 
    color: '#fff', 
    fontWeight: 'bold', 
  },


// TELA PRINCIPAL


  container: {
    flex: 1,
    backgroundColor: '#f5f2ef', 
  },

  // =========================
  // HEADER (LOGO + LOJA + SETA)
  // =========================

  headerFigma: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    
    elevation: 4,
    zIndex: 20,
  },

  logoHeader: { 
    width: 50, 
    height: 50, 
    borderRadius: 25, 
    marginRight: 12,
   },

  rowCenter: { 
    flexDirection: 'row',
    alignItems: 'center',
   },

  headerTitle: { 
    fontSize: 16, 
    fontWeight: '700',
    color: '#111',
   },

  arrowDown: { 
    fontSize: 14, 
    marginLeft: 8, 
    color: '#111',
   },

  headerSub: { 
    fontSize: 12, 
    color: '#666', 
    marginTop: 2 ,
  },

  // =========================
  // DROPDOWN DE LOJAS
  // =========================

  dropdownMenu: {
    position: 'absolute',
    top: 66,
    left: 14,
    right: 14,
    backgroundColor: '#fff',
    elevation: 8,
    borderRadius: 8,
    paddingVertical: 6,
    zIndex: 50,
  },

  dropdownTouch: { 
    paddingVertical: 8, 
    paddingHorizontal: 12 ,
  },

  dropdownItem: { 
    fontSize: 14, 
    color: '#222' ,
  },

  // =========================
  // CONTEÚDO ROLÁVEL
  // =========================

  scrollContent: {
    paddingBottom: 120, // deixa espaço para o menu inferior fixo
  },

  // =========================
  // BANNER PROMOCIONAL
  // =========================
  
  bannerWrapper: { 
    width: '100%', 
    
    alignItems: 'center', 
    marginBottom: 8 ,
  },

  bannerBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 185,
    backgroundColor: '#d9d9d9',
    zIndex: 0,
  },

  bannerContainer: {
    marginTop: 12,
    width: '80%',
    borderRadius: 12,
    overflow: 'hidden',
    alignItems: 'center',
    zIndex: 2,
  },

  bannerImage: { 
    width: '100%', 
    height: 200, 
    resizeMode: 'cover',
   },

  promoTag: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#d32f2f',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    zIndex: 5,
  },
  promoTagText: { 
    color: '#fff',
     fontWeight: '700', 
     fontSize: 12 ,
  },

  // =========================
  // SEÇÕES (Populares / Bebidas / Lanches)
  // =========================
  section: { 
    marginTop: 18, 
    paddingHorizontal: 12, 
  },

  sectionTitle: { 
    fontSize: 18, 
    fontWeight: '700',
     marginBottom: 10, 
     color: '#222' ,
  },

  // --- Populares (grid 2x2) ---
  popularesGrid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    justifyContent: 'space-between', 
    paddingHorizontal: 25,
    
  },

  popularCard: { 
    width: '45%', 
    marginBottom: 28, 
    borderRadius: 25, 
    overflow: 'hidden', 
    backgroundColor: '#fff', 
    elevation: 2,
   },

  popularCardImage: { 
    width: '100%', 
    height: 110, 
    resizeMode: 'cover',
   },

  popularCardText: {
    position: 'absolute',
    top: 8,
    left: 8,
    color: '#fff',
    fontWeight: '700',
    backgroundColor: 'rgba(0,0,0,0.45)',
    paddingHorizontal: 6,
    borderRadius: 6,
    overflow: 'hidden',
  },

  // --- Separador (grãos) ---
  separatorImage: { 
    width: '100%', 
    height: 110, 
    resizeMode: 'cover',
    marginTop: 42,
   },

  // --- Carrossel horizontal (Bebidas / Lanches) ---
  horizontalCardWrapper: {
     marginRight: 12, 
     width: 120 ,
  },

  horizontalCard: { 
    width: 120, 
    height: 120,
    borderRadius: 12, 
    resizeMode: 'cover' ,
  },

  // =========================
  // MENU INFERIOR FIXO
  // =========================
  bottomMenu: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#333', // fundo cinza escuro
    paddingVertical: 10,
    elevation: 10,
    zIndex: 40,
    bottom: 35,
   
  },

  bottomButton: { 
  alignItems: 'center',
 },

  bottomButtonText: { 
    fontSize: 12,
    marginTop: 2,
   },

   indicatorsContainer: {
  flexDirection: 'row',
  justifyContent: 'center',
  marginTop: 8,
},

// MAARCADORES LANCHES E BEBIDAS

indicator: {
  width: 12,
  height: 12,
  borderRadius: 6,
  marginHorizontal: 4,
},

activeIndicator: {
  backgroundColor: '#900020', // indicador ativo
},

inactiveIndicator: {
  backgroundColor: '#f0c0c0', // indicador inativo, cor leve clara
},

// PRODUCT SCREEN

 container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topGray: {
    height: height * 0.3,
    backgroundColor: '#e0e0e0',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 20,
  },
  imageWrapper: {
    position: 'absolute',
    bottom: -50, // sobreposição na linha branca
  },
  productImage: {
    width: 150,
    height: 150,
    
    resizeMode: 'cover',
  },
  bottomWhite: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: 75, // compensando a imagem
    paddingHorizontal: 20,
    paddingTop: 20,
  },
   nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between', // garante nome à esquerda e seletor à direita
    marginBottom: 12,
  },

  productName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111',
  },
  productPrice: {
    fontSize: 16,
    fontWeight: '500',
    color: '#888',
    marginTop: 4,
  },

 quantitySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 'auto', // ajusta só ao tamanho do conteúdo
  },
  
  quantityButton: {
    backgroundColor: '#900020',
    padding: 10,
    borderRadius: 8,
    
  },

  quantityButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },

  quantityText: {
    fontSize: 18,
    fontWeight: '700',
    marginHorizontal: 12,
  },

  description: {
    fontSize: 16,
    color: '#444',
    lineHeight: 22,
    marginBottom: 25,
    padding: 40,
  },

  addButton: {
    backgroundColor: '#900020',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },

  backButton: {
  position: 'absolute',
  top: 40, // distância do topo da tela
  left: 20,
  width: 40,
  height: 40,
  borderRadius: 20,
  backgroundColor: '#d32f2f', // vermelho mais vibrante
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 10,
},


});
