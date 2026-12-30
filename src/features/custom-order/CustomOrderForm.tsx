import { CopyIcon } from '@phosphor-icons/react/dist/csr/Copy';
import { useId, useRef, useState, type SubmitEvent } from 'react';
import { toast } from 'sonner';
import { Button, ButtonLink } from '../../components/Button';
import { Field } from '../../components/Field';
import { SHOP } from '../../data/shop';
import { useHydrated } from '../../hooks/useHydrated';
import {
  buildOrderMessage, earliestDate, EMPTY_ORDER, estimate, ORDER_TYPES, validateCustomOrder,
  type CustomOrder, type CustomOrderErrors,
} from '../../lib/customOrder';
import { formatPrice } from '../../lib/format';
import styles from './CustomOrderForm.module.css';

const FIELD_ORDER = ['type', 'people', 'date', 'name', 'phone'] as const;

function copy(text: string) {
  navigator.clipboard.writeText(text).then(
    () => toast('Message copié'),
    () => toast.error('Copie impossible. Sélectionnez le texte à la main.'),
  );
}

export function CustomOrderForm() {
  const [order, setOrder] = useState<CustomOrder>(EMPTY_ORDER);
  const [errors, setErrors] = useState<CustomOrderErrors>({});
  const [message, setMessage] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const hydrated = useHydrated();
  const prefix = useId();

  const range = estimate(order);

  function update(field: keyof CustomOrder, value: string) {
    setOrder((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setMessage(null);
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateCustomOrder(order, new Date());
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((field) => found[field]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setMessage(buildOrderMessage(order));
    requestAnimationFrame(() => {
      resultRef.current?.focus({ preventScroll: true });
      resultRef.current?.scrollIntoView({ block: 'nearest' });
    });
  }

  return (
    <section id="commande" className={styles.section} aria-labelledby="commande-titre">
      <div className={styles.intro}>
        <h2 id="commande-titre">Commande personnalisée</h2>
        <p>
          Un gâteau d’anniversaire, un plateau pour l’équipe, des baguettes pour quarante&nbsp;? Dites-nous ce qu’il vous faut.
          La boulangerie vous rappelle pour confirmer la faisabilité, le prix et la date.
        </p>
      </div>

      <form ref={formRef} className={styles.form} onSubmit={submit} noValidate>
        <fieldset className={styles.types} aria-describedby={errors.type ? `${prefix}-type-error` : undefined}>
          <legend>Que souhaitez-vous commander&nbsp;?</legend>
          <div className={styles.typeGrid}>
            {ORDER_TYPES.map((type) => (
              <label key={type.id} className={styles.type}>
                <input type="radio" name="type" value={type.id} checked={order.type === type.id} onChange={() => update('type', type.id)} />
                <span>
                  <strong>{type.name}</strong>
                  {type.description}
                </span>
              </label>
            ))}
          </div>
          {errors.type ? <p id={`${prefix}-type-error`} className={styles.error}>{errors.type}</p> : null}
        </fieldset>

        <div className={styles.fields}>
          <Field
            id={`${prefix}-people`}
            label="Nombre de personnes (facultatif)"
            error={errors.people}
            hint={range ? `Comptez entre ${formatPrice(range[0])} et ${formatPrice(range[1])}, à titre indicatif.` : 'Pour une première idée de prix.'}
          >
            {(control) => <input {...control} name="people" type="number" inputMode="numeric" min={1} max={500} value={order.people} onChange={(event) => update('people', event.target.value)} />}
          </Field>
          <Field id={`${prefix}-date`} label="Date de retrait" error={errors.date} hint="Trois jours à l’avance, sauf le lundi.">
            {(control) => <input {...control} name="date" type="date" min={hydrated ? earliestDate(new Date()) : undefined} value={order.date} onChange={(event) => update('date', event.target.value)} />}
          </Field>
          <Field id={`${prefix}-diet`} label="Allergies ou régime (facultatif)" wide>
            {(control) => <input {...control} name="diet" type="text" placeholder="Sans lait, vegan, fruits à coque" value={order.diet} onChange={(event) => update('diet', event.target.value)} />}
          </Field>
          <Field id={`${prefix}-details`} label="Votre idée en quelques mots (facultatif)" wide>
            {(control) => <textarea {...control} name="details" rows={4} placeholder="Thème, parfum, inscription sur le gâteau, budget" value={order.details} onChange={(event) => update('details', event.target.value)} />}
          </Field>
          <Field id={`${prefix}-name`} label="Votre nom" error={errors.name}>
            {(control) => <input {...control} name="name" type="text" autoComplete="name" value={order.name} onChange={(event) => update('name', event.target.value)} />}
          </Field>
          <Field id={`${prefix}-phone`} label="Téléphone" error={errors.phone}>
            {(control) => <input {...control} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="06 12 34 56 78" value={order.phone} onChange={(event) => update('phone', event.target.value)} />}
          </Field>
        </div>

        <div className={styles.submit}>
          <Button type="submit">Préparer ma demande</Button>
          <p>Rien n’est validé tant que la boulangerie ne vous a pas rappelé.</p>
        </div>

        {message ? (
          <div ref={resultRef} className={styles.result} tabIndex={-1} role="status">
            <h3>Votre demande est prête à partir</h3>
            <p className={styles.message}>{message}</p>
            <div className={styles.resultActions}>
              {SHOP.contactEmail ? (
                <ButtonLink href={`mailto:${SHOP.contactEmail}?subject=${encodeURIComponent('Commande personnalisée')}&body=${encodeURIComponent(message)}`}>Envoyer par e-mail</ButtonLink>
              ) : null}
              <Button onClick={() => copy(message)}><CopyIcon weight="bold" aria-hidden /> Copier le message</Button>
              <ButtonLink variant="outline" href={SHOP.phoneHref}>Appeler la boulangerie</ButtonLink>
            </div>
          </div>
        ) : null}
      </form>
    </section>
  );
}
