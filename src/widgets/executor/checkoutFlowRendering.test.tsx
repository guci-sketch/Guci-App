import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { CustomerReviewFormModal } from './CustomerReviewFormModal';
import { CheckoutHandoffModal } from './CheckoutHandoffModal';

test('PIC signature initial render is neutral and does not announce evaluation or checkout', () => {
  const markup = renderToStaticMarkup(<CustomerReviewFormModal initialName="QA PIC" onClose={() => {}} onSubmit={async () => {}} />);
  assert.match(markup, /Tanda Tangan Pelanggan/);
  assert.match(markup, /Konfirmasi Tanda Tangan/);
  assert.doesNotMatch(markup, /penilaian|feedback|rating|rahasia|bintang|\bWO\b|Ambil Foto Akhir/i);
});

test('final handoff exposes photo capture only and no evaluation detail', () => {
  const markup = renderToStaticMarkup(<CheckoutHandoffModal isOnline onCapture={() => {}} onReturn={() => {}} />);
  assert.match(markup, /Dokumentasi Akhir/);
  assert.match(markup, /Ambil Foto Akhir/);
  assert.match(markup, /Kembali ke Lembar Kerja/);
  assert.doesNotMatch(markup, /penilaian|feedback|rating|rahasia|bintang|\bWO\b|STRICT_BLIND/i);
});

test('offline final handoff disables capture and provides recovery guidance', () => {
  const markup = renderToStaticMarkup(<CheckoutHandoffModal isOnline={false} onCapture={() => {}} onReturn={() => {}} />);
  assert.match(markup, /Sambungkan internet/);
  assert.match(markup, /<button[^>]*disabled=""[^>]*>Ambil Foto Akhir<\/button>/);
  assert.doesNotMatch(markup, /<button[^>]*disabled=""[^>]*>Kembali ke Lembar Kerja<\/button>/);
});
