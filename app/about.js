import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Linking,
  Image
} from 'react-native';

export default function About() {
  const openLink = (url) => {
    Linking.openURL(url).catch(err => 
      alert('No se pudo abrir el enlace')
    );
  };

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'almontejose156@gmail.com',
      url: 'mailto:almontejose156@gmail.com'
    },
    {
      icon: '📱',
      title: 'Teléfono',
      value: '+1 849 354 0783',
      url: 'tel:+18493540783'
    },
    {
      icon: '💼',
      title: 'LinkedIn',
      value: 'linkedin.com/in/jldesigndev',
      url: 'https://linkedin.com/in/jldesigndev'
    },
    {
      icon: '🐙',
      title: 'GitHub',
      value: 'github.com/jluis0618',
      url: 'https://github.com/jluis0618'
    },
    {
      icon: '📸',
      title: 'Instagram',
      value: '@jd_leon06',
      url: 'https://instagram.com/jd_leon06'
    }
  ];

  const skills = [
    'React Native',
    'JavaScript',
    'TypeScript',
    'Node.js',
    'Firebase',
    'API Integration',
    'UI/UX Design',
    'Git & GitHub'
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.photoContainer}>
          <Image 
            source={require('../assets/1707738126721.jpg')} 
            style={styles.photo}
          />
          <View style={styles.photoBadge}>
            <Text style={styles.photoBadgeText}>👨‍💻</Text>
          </View>
        </View>
        <Text style={styles.name}>Jose Luis De Leon</Text>
        <Text style={styles.title}>Desarrollador Mobile</Text>
        <Text style={styles.location}>📍 Santo Domingo, República Dominicana</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Sobre Mí</Text>
        <Text style={styles.sectionText}>
          Desarrollador de aplicaciones móviles con experiencia en React Native y Expo. 
          Apasionado por crear soluciones innovadoras y experiencias de usuario excepcionales. 
          Siempre aprendiendo nuevas tecnologías y mejorando mis habilidades.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Habilidades Técnicas</Text>
        <View style={styles.skillsContainer}>
          {skills.map((skill, index) => (
            <View key={index} style={styles.skillChip}>
              <Text style={styles.skillText}>{skill}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contacto</Text>
        <View style={styles.contactGrid}>
          {contactInfo.map((item, index) => (
            <TouchableOpacity 
              key={index}
              style={styles.contactCard}
              onPress={() => openLink(item.url)}
            >
              <Text style={styles.contactIcon}>{item.icon}</Text>
              <Text style={styles.contactTitle}>{item.title}</Text>
              <Text style={styles.contactValue}>{item.value}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🚀 Proyectos Destacados</Text>
        <View style={styles.projectCard}>
          <Text style={styles.projectTitle}>Caja de Herramientas App</Text>
          <Text style={styles.projectDescription}>
            Aplicación multipropósito desarrollada con React Native y Expo que integra 
            múltiples APIs para ofrecer diversas funcionalidades en un solo lugar.
          </Text>
          <Text style={styles.projectTech}>
            Tecnologías: React Native, Expo, Axios, APIs REST
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    alignItems: 'center',
    padding: 30,
    backgroundColor: 'white',
    marginBottom: 10,
  },
  photoContainer: {
    position: 'relative',
    marginBottom: 20,
  },
  photo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#3b82f6',
  },
  photoBadge: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: '#3b82f6',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  photoBadgeText: {
    fontSize: 14,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  title: {
    fontSize: 18,
    color: '#3b82f6',
    fontWeight: '600',
    marginBottom: 5,
  },
  location: {
    fontSize: 14,
    color: '#666',
  },
  section: {
    backgroundColor: 'white',
    padding: 20,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  sectionText: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  skillChip: {
    backgroundColor: '#e0f2fe',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    margin: 4,
  },
  skillText: {
    color: '#0369a1',
    fontSize: 14,
    fontWeight: '500',
  },
  contactGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  contactCard: {
    width: '48%',
    backgroundColor: '#f8fafc',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  contactIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  contactTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  contactValue: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  projectCard: {
    backgroundColor: '#f0f9ff',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#3b82f6',
  },
  projectTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  projectDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 8,
  },
  projectTech: {
    fontSize: 12,
    color: '#3b82f6',
    fontStyle: 'italic',
  },
  educationCard: {
    backgroundColor: '#f0fdf4',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#10b981',
  },
  educationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  educationInstitution: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  educationYear: {
    fontSize: 12,
    color: '#10b981',
    fontWeight: '500',
  },
  footer: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#1e293b',
  },
  footerText: {
    color: 'white',
    fontSize: 14,
    marginBottom: 5,
    textAlign: 'center',
  },
  footerSubtext: {
    color: '#94a3b8',
    fontSize: 12,
    textAlign: 'center',
  },
});