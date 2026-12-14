/* Cadastro dos jovens: envia para o e-mail da Direcção (FormSubmit) */
(function () {
  var form = document.getElementById("f-cadastro"), estado = document.getElementById("c-estado");
  if (!form) return;
  var email = (window.SJ && SJ.emailDireccao) || "sjiecazonaverde@gmail.com";
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var f = new FormData(form);
    var corpo = {
      _subject: "Novo cadastro: " + f.get("nome"), _template: "table", _captcha: "false",
      "Nome": f.get("nome"), "Data de nascimento": f.get("nascimento"), "Telefone": f.get("telefone"),
      "Bairro": f.get("bairro"), "Ocupação": f.get("ocupacao"), "Estuda/trabalha em": f.get("area") || "-",
      "Pais na congregação": f.get("pais"), "Frequenta desde": f.get("desde") || "-",
      "Comissão de interesse": f.get("comissao") || "Ainda não sabe", "Autorização": "Sim"
    };
    estado.textContent = "A enviar...";
    fetch("https://formsubmit.co/ajax/" + email, {
      method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(corpo)
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (j && (j.success === false || j.success === "false")) {
        estado.textContent = "Não foi possível enviar agora. Tenta outra vez mais tarde.";
        return;
      }
      estado.textContent = "Cadastro enviado. Obrigado, " + String(f.get("nome")).split(" ")[0] + "!";
      form.reset();
    }).catch(function () {
      estado.textContent = "Não foi possível enviar agora. Verifica a ligação e tenta outra vez.";
    });
  });
})();
