type FieldName = "first_name" | "last_name" | "email" | "subject" | "message";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_SUBMIT_MS = 2500;
const FIELD_NAMES: FieldName[] = [
  "first_name",
  "last_name",
  "email",
  "subject",
  "message",
];

function validateField(name: FieldName, raw: string): string {
  const value = raw.trim();

  switch (name) {
    case "first_name":
      if (!value) return "Ingresa tu nombre.";
      if (value.length < 2) return "El nombre debe tener al menos 2 caracteres.";
      return "";

    case "last_name":
      if (!value) return "Ingresa tu apellido.";
      if (value.length < 2)
        return "El apellido debe tener al menos 2 caracteres.";
      return "";

    case "email":
      if (!value) return "Ingresa tu correo electrónico.";
      if (/\s/.test(value)) return "El correo no puede contener espacios.";
      if (value.includes("..") || !EMAIL_PATTERN.test(value))
        return "Ingresa un correo válido (ej. nombre@dominio.com).";
      return "";

    case "subject":
      if (!value) return "Ingresa un asunto para tu proyecto.";
      if (value.length < 3)
        return "El asunto debe tener al menos 3 caracteres.";
      return "";

    case "message":
      if (!value) return "Cuéntame un poco sobre tu proyecto.";
      if (value.length < 10)
        return "Escribe al menos 10 caracteres para entender mejor tu idea.";
      return "";
  }
}

export function initContactForm() {
  const form = document.querySelector<HTMLFormElement>("[data-contact-form]");
  if (!form) return;

  const loadedAt = Date.now();
  const submitButton =
    form.querySelector<HTMLButtonElement>("[data-send-button]");
  const submitLabel = form.querySelector<HTMLElement>("[data-send-label]");
  const statusEl = form.querySelector<HTMLElement>("[data-form-status]");
  const defaultLabel = submitLabel?.textContent?.trim() || "Enviar mensaje";

  const getInput = (name: FieldName) =>
    form.querySelector<HTMLInputElement | HTMLTextAreaElement>(
      `[name="${name}"]`,
    );

  const setError = (name: FieldName, message: string) => {
    const errorEl = form.querySelector<HTMLElement>(
      `[data-error-for="${name}"]`,
    );
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.hidden = !message;
    }

    const input = getInput(name);
    if (input) {
      if (message) {
        input.setAttribute("aria-invalid", "true");
      } else {
        input.removeAttribute("aria-invalid");
      }
    }
  };

  const setStatus = (type: "success" | "error" | "idle", message = "") => {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.hidden = type === "idle" || !message;
    statusEl.dataset.state = type;
  };

  const setLoading = (loading: boolean) => {
    if (submitButton) submitButton.disabled = loading;
    if (submitLabel) {
      submitLabel.textContent = loading ? "Enviando..." : defaultLabel;
    }
  };

  const validateAndMark = (name: FieldName): boolean => {
    const input = getInput(name);
    if (!input) return true;
    const error = validateField(name, input.value);
    setError(name, error);
    return !error;
  };

  for (const name of FIELD_NAMES) {
    const input = getInput(name);
    if (!input) continue;

    input.addEventListener("blur", () => {
      if (input.value.trim() || input.getAttribute("aria-invalid") === "true") {
        validateAndMark(name);
      }
    });

    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") {
        validateAndMark(name);
      }
      if (statusEl && !statusEl.hidden) setStatus("idle");
    });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    setStatus("idle");

    let firstInvalid: HTMLInputElement | HTMLTextAreaElement | null = null;
    for (const name of FIELD_NAMES) {
      const ok = validateAndMark(name);
      if (!ok && !firstInvalid) {
        firstInvalid = getInput(name);
      }
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const botcheck = Boolean(
      form.querySelector<HTMLInputElement>('input[name="botcheck"]')?.checked,
    );
    if (botcheck || Date.now() - loadedAt < MIN_SUBMIT_MS) {
      form.reset();
      setStatus(
        "success",
        "¡Mensaje enviado! Gracias por escribirme, te responderé lo antes posible.",
      );
      return;
    }

    const accessKey =
      form
        .querySelector<HTMLInputElement>('input[name="access_key"]')
        ?.value.trim() ?? "";
    if (!accessKey) {
      setStatus(
        "error",
        "El formulario no está configurado. Escríbeme por WhatsApp o correo.",
      );
      return;
    }

    const firstName = getInput("first_name")?.value.trim() ?? "";
    const lastName = getInput("last_name")?.value.trim() ?? "";
    const fullName = `${firstName} ${lastName}`.trim();
    const email = getInput("email")?.value.trim() ?? "";
    const subject = getInput("subject")?.value.trim() ?? "";
    const message = getInput("message")?.value.trim() ?? "";

    submitButton?.dispatchEvent(new CustomEvent("send:launch"));
    setLoading(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: fullName,
          from_name: fullName,
          email,
          subject,
          message,
          botcheck,
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && data.success) {
        form.reset();
        for (const name of FIELD_NAMES) setError(name, "");
        setStatus(
          "success",
          "¡Mensaje enviado! Gracias por escribirme, te responderé lo antes posible.",
        );
      } else {
        setStatus(
          "error",
          "No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme por otro método.",
        );
      }
    } catch {
      setStatus(
        "error",
        "Error de conexión. Revisa tu internet e inténtalo de nuevo.",
      );
    } finally {
      setLoading(false);
    }
  });
}
