const React = require('react');
const { Body, Container, Head, Hr, Html, Section, Text } = require('@react-email/components');

const ContactEmail = ({ name, email, message }) => {
  return React.createElement(
    Html,
    null,
    React.createElement(
      Head,
      null
    ),
    React.createElement(
      Body,
      { style: { fontFamily: '"Segoe UI", Roboto, sans-serif', backgroundColor: '#f5f5f5' } },
      React.createElement(
        Container,
        { style: { maxWidth: '600px', margin: '0 auto', padding: '20px' } },
        React.createElement(
          Section,
          { style: { backgroundColor: '#ffffff', borderRadius: '8px', padding: '30px' } },
          React.createElement(
            Text,
            { style: { fontSize: '24px', fontWeight: 'bold', color: '#d4416f', marginBottom: '10px' } },
            '✨ Nouveau Message de Contact'
          ),
          React.createElement(
            Text,
            { style: { fontSize: '14px', color: '#666666', marginBottom: '20px' } },
            `Reçu le ${new Date().toLocaleDateString('fr-FR')}`
          ),
          React.createElement(Hr, { style: { borderColor: '#d4416f', margin: '20px 0' } }),
          React.createElement(
            Section,
            { style: { marginBottom: '20px' } },
            React.createElement(
              Text,
              { style: { fontSize: '14px', color: '#333333', marginBottom: '8px' } },
              React.createElement('strong', null, '👤 Nom : '),
              name
            ),
            React.createElement(
              Text,
              { style: { fontSize: '14px', color: '#333333', marginBottom: '8px' } },
              React.createElement('strong', null, '📧 Email : '),
              React.createElement('a', { href: `mailto:${email}`, style: { color: '#d4416f', textDecoration: 'none' } }, email)
            )
          ),
          React.createElement(Hr, { style: { borderColor: '#e0e0e0', margin: '20px 0' } }),
          React.createElement(
            Section,
            { style: { backgroundColor: '#f9f9f9', padding: '15px', borderLeft: '4px solid #d4416f', borderRadius: '4px' } },
            React.createElement(
              Text,
              { style: { fontSize: '14px', color: '#333333', fontWeight: 'bold', marginBottom: '10px' } },
              '💬 Message :'
            ),
            React.createElement(
              Text,
              { style: { fontSize: '14px', color: '#555555', lineHeight: '1.6', whiteSpace: 'pre-wrap' } },
              message
            )
          ),
          React.createElement(Hr, { style: { borderColor: '#e0e0e0', margin: '20px 0' } }),
          React.createElement(
            Text,
            { style: { fontSize: '12px', color: '#999999', textAlign: 'center' } },
            '🌿 Soamibango - Vos secrets beauté capillaires'
          )
        )
      )
    )
  );
};

module.exports = { ContactEmail };
