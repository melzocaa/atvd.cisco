let contacts = [
    { name: "Maxwell Wright", phone: "(0191) 719 6495", email: "Suidae@nunc.co.uk" },
    { name: "Rene Valens", phone: "0800 1111", email: "nullam.enim@felis.com" },
    { name: "Clement Duval", phone: "011 32 322 233", email: "pellentesque@nec.net" }
];

contacts.push({ name: "Maisie Haley", phone: "0913 531 3030", email: "risus.Quisque@urna.ca" });

let ultimo = contacts.length - 1;

document.getElementById('output').innerHTML = `
    <div class="contact-card">
        <strong>🥇 Primeiro Contato:</strong>
        ${contacts[0].name} / ${contacts[0].phone} / ${contacts[0].email}
    </div>
    <div class="contact-card">
        <strong>🥉 Último Contato:</strong>
        ${contacts[ultimo].name} / ${contacts[ultimo].phone} / ${contacts[ultimo].email}
    </div>
`;
