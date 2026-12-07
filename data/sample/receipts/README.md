# Receipt image samples

Receipt photos for demo testing. `receipt-01.jpg` to `receipt-10.jpg` are real
receipts with personal and payment details covered (card numbers, approval and
merchant numbers, terminal/serial numbers, loyalty numbers, customer and owner
names, business registration numbers, receipt barcodes, Wi-Fi password, store addresses and phone numbers).
`thumbs/` holds small previews for the demo picker.

The demo app lists them in `app/demo-data.js` (`FRIDGE_SAMPLE_RECEIPTS`); see
`data/sample/README.md` for each receipt's store, date and total.

Supported image formats in the app are JPEG, PNG, and WebP. Do not add receipts
whose names, payment details, loyalty numbers, or other personal information are
still readable.
