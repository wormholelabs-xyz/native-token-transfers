// Recorded on a local Canton 3.7.3 sandbox (dpm sandbox) with the NTT flow service
// (canton/disclosure/service) and the core disclosure service (guardiand canton-disclosure-service)
// in front of it: the setup of __tests__/integration/daml (SdkSetup:sdkSetup), then the integration
// test (__tests__/integration/sandbox.test.ts) with CANTON_NTT_FIXTURE_OUT set. Party ids and
// contract ids are from that sandbox only.
// Regenerate with writeSandboxFixtures.ts; do not edit by hand.
export const SANDBOX = {
  setup: {
    owned: {
      admin:
        "SdkOwnedAdmin-s6-fb9a0f58::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
      instrumentAdmin:
        "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
      managerAddress:
        "e76be572c564bc100782520799c5556127743a47dbe2575787b2b8cad96f90ee",
      tokenDecimals: 10,
      instrumentId: "sdk-owned-s6",
      reserveCustodian:
        "SdkOwnedAdmin-s6-fb9a0f58::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
      transceiverAddress:
        "734bbaa9be992f1c840c4947d60aafb2829097ce0cf524f6e7f3ced79c59bf8c",
    },
    guardianGovernance:
      "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
    burning: {
      admin:
        "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
      instrumentAdmin:
        "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
      managerAddress:
        "ce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7",
      tokenDecimals: 8,
      instrumentId:
        "wormhole-ntt:9ad43b00f4afe7a51af43bd361d0235e98dffd7d537e46b5c94f36f038bfa2e6",
      reserveCustodian:
        "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
      transceiverAddress:
        "3d5d8f93129c519532f0b2cc6df546caa85351e6cb489ad16b0d6d0eb2a6ac8d",
    },
    locking: {
      admin:
        "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
      instrumentAdmin:
        "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
      managerAddress:
        "c37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6",
      tokenDecimals: 10,
      instrumentId: "sdk-lock-s6",
      reserveCustodian:
        "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
      transceiverAddress:
        "5ce73e76fc26b8594353d4ae14cb2a7b4ac91d75f81741f93d59958be29efd79",
    },
    nttCustody:
      "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
    user: "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
    other:
      "SdkOther-s6-2d0cd0f1::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
  },
  managers: {
    managers: [
      {
        managerAddress:
          "c37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6",
        contractId:
          "00c2374db4bde91c8251367f30da796d870903b9d6071824e9cde8a503e0f24f33ca12122017d0f136c4a20cfb88e27d89a3bf424c4f5b7bd8d34a664e5205b40fd8c697fc",
        chainId: 75,
        managerId: "1",
        tokenConfig: "LockUnlock",
        instrumentId: {
          admin:
            "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          id: "sdk-lock-s6",
        },
        reserveCustodian:
          "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
        paused: false,
        tokenDecimals: 10,
        admin:
          "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
        peers: {
          "2": {
            managerAddress:
              "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
            transceiverAddress:
              "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
            decimals: 18,
          },
        },
      },
      {
        managerAddress:
          "ce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7",
        contractId:
          "00239ff14e7718e43deb7da39a8afcbee55d672b8d49f28cbe1c73f926b50552dfca121220d912f93c8291aeedf3a4f238a3471db3f6bdab1e20055c8aefb3b3c9accdfa39",
        chainId: 75,
        managerId: "0",
        tokenConfig: "BurnMint",
        instrumentId: {
          admin:
            "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          id: "wormhole-ntt:9ad43b00f4afe7a51af43bd361d0235e98dffd7d537e46b5c94f36f038bfa2e6",
        },
        reserveCustodian:
          "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
        paused: false,
        tokenDecimals: 8,
        admin:
          "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
        peers: {
          "2": {
            managerAddress:
              "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
            transceiverAddress:
              "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
            decimals: 18,
          },
        },
      },
      {
        managerAddress:
          "e76be572c564bc100782520799c5556127743a47dbe2575787b2b8cad96f90ee",
        contractId:
          "0090cc437b30a32196531004af1211ba61a906341ac8ad0c28debf24dd6a50d2c7ca12122073bed3fccfbeeb648aff56548a3307377df50972f9a43b4d0a26d4a5597618fe",
        chainId: 75,
        managerId: "2",
        tokenConfig: "LockUnlock",
        instrumentId: {
          admin:
            "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          id: "sdk-owned-s6",
        },
        reserveCustodian:
          "SdkOwnedAdmin-s6-fb9a0f58::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
        paused: false,
        tokenDecimals: 10,
        admin:
          "SdkOwnedAdmin-s6-fb9a0f58::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
        peers: {
          "2": {
            managerAddress:
              "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
            transceiverAddress:
              "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
            decimals: 18,
          },
        },
      },
    ],
  },
  burnTransfer: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00239ff14e7718e43deb7da39a8afcbee55d672b8d49f28cbe1c73f926b50552dfca121220d912f93c8291aeedf3a4f238a3471db3f6bdab1e20055c8aefb3b3c9accdfa39",
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              transceiverEmitterCid:
                "004e2975129cc2b702e0193c2a2be8d4a9809def96e219b48c388ae26116beb9dbca121220e544c02d79e1dec033f83582784e665f7327360296ec876b6072d9e68e129556",
              coreStateCid:
                "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
              ledgerCid: null,
              recipientChain: "2",
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000aa",
              },
              rawAmount: "100000000",
              nonce: "1317429228",
              consistencyLevel: "0",
              inputHoldingCids: [
                "00682a471756217b9ccd3db42c86af789d3908827b94a321718513456f87d085f2ca121220f58858876961447a3f8b619f48e39720685ab80a2691da2ae0650ff9db8282ea",
              ],
              feeAllocation: null,
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
              expectedManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "ce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7",
              },
              expectedRecipientManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              },
            },
          },
        },
      ],
      commandId:
        "ntt-private-send-e403fa54dae2c925dd670c6d653ccb0dc847ff5ebddeab767cd0f18649bb8c48",
      actAs: [
        "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
      ],
      disclosedContracts: [
        {
          templateId:
            "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00239ff14e7718e43deb7da39a8afcbee55d672b8d49f28cbe1c73f926b50552dfca121220d912f93c8291aeedf3a4f238a3471db3f6bdab1e20055c8aefb3b3c9accdfa39",
          createdEventBlob:
            "CgMyLjES6g0KRQAjn/FOdxjkPet9o5qK/L7lXWcrjUnyjL4cc/kmtQVS38oSEiDZEvk8gpGu7fOk8jijRx2z9r2rHiAFXIrvs7PJrM36ORIDbnR0GmYKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NTFmYzc4MjQ3ZjhiNDViOTE5MDRmOTUxYWNjY2JjYTE2YzdlZGIwY2E2N2QxMDQxNjBkNWQxODY1MGYzOWFhNgpiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAY2U4M2E1NzBkOTQyNzQ1NDM5OTdhYTJmNTk3YWMzZDMzM2Q0OWMzYzEyMDM1YjhmYmEyN2U3ZmI3NGRlN2JmNwoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKUQpPQk13b3JtaG9sZS1udHQ6OWFkNDNiMDBmNGFmZTdhNTFhZjQzYmQzNjFkMDIzNWU5OGRmZmQ3ZDUzN2U0NmI1Yzk0ZjM2ZjAzOGJmYTJlNgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJANzAxNzZkNDU1ODU2YmE5MDA3MTI2MTA4NThkNzg3ZjkwMjViNWU5MjA2NmFhY2I4ZjVlZmRhYTAyYjRjM2VjMwrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAmLb5eZcNl9MMecTFv2HbolikaKKqpM9F7+pLzMQR5K3KEhIg9Jljkv4Ok0lsYfKatEangLbIJAzS0XybuIc3bH4SjQIKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5OQtGALUkYgYAQioKJgokCAESIE9LeDi9rtt6fRgGIvGyfkwIrd5QYAARxwpphVcfyBRNEB4=",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
          contractId:
            "004e2975129cc2b702e0193c2a2be8d4a9809def96e219b48c388ae26116beb9dbca121220e544c02d79e1dec033f83582784e665f7327360296ec876b6072d9e68e129556",
          createdEventBlob:
            "CgMyLjESngUKRQBOKXUSnMK3AuAZPCor6NSpgJ3vluIZtIw4iuJhFr6528oSEiDlRMAteeHewDP4NYJ4TmZfcyc2Apbsh2tgctnmjhKVVhINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAM2Q1ZDhmOTMxMjljNTE5NTMyZjBiMmNjNmRmNTQ2Y2FhODUzNTFlNmNiNDg5YWQxNmIwZDZkMGViMmE2YWM4ZAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OTkLRgC1JGIGAEIqCiYKJAgBEiCNssm1Qysxzge+ZhL0yroD9R9rOvGva9uWE+JCrUab1hAe",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
          createdEventBlob:
            "CgMyLjESowkKRQD3PjPdLjOadIDMsGSZ7tgd1486GbeyBFjdSKRfOml6acoSEiAusXIJZhMThYbuCQJ/srq+Cdk3gCA7vSorAA7x5XasnxINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk51LTAtCRiBgBCKgomCiQIARIgsjv7A6mjPPfjFVYwXC2v/EL0WyxW7rJ4hD4BW6/nZ6EQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
        {
          templateId:
            "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
          createdEventBlob:
            "CgMyLjES0wMKRQCYtvl5lw2X0wx5xMW/YduiWKRooqqkz0Xv6kvMxBHkrcoSEiD0mWOS/g6TSWxh8pq0RqeAtsgkDNLRfJu4hzdsfhKNAhINdG9rZW4tY2lwMDA1NhpsCkAxMGIxNjEyMTUxYjQxN2IxNzgzMjM2OGNkMWQ5YmM5OWUwZGJhNTJjN2NhODQyYjY3MWY0NGIyZDYyMTY4NjJjEgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5aInntCRiBgBCKgomCiQIARIgo75lcGbTBQp828srcrL5cB80M9eQ4iklTAKMi3gyTuQQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
      ],
      synchronizerId:
        "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
      packageIdSelectionPreference: [
        "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93",
      ],
    },
    flowUrl:
      "/v1/flows/transfer?manager=ce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00239ff14e7718e43deb7da39a8afcbee55d672b8d49f28cbe1c73f926b50552dfca121220d912f93c8291aeedf3a4f238a3471db3f6bdab1e20055c8aefb3b3c9accdfa39",
          createdEventBlob:
            "CgMyLjES6g0KRQAjn/FOdxjkPet9o5qK/L7lXWcrjUnyjL4cc/kmtQVS38oSEiDZEvk8gpGu7fOk8jijRx2z9r2rHiAFXIrvs7PJrM36ORIDbnR0GmYKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NTFmYzc4MjQ3ZjhiNDViOTE5MDRmOTUxYWNjY2JjYTE2YzdlZGIwY2E2N2QxMDQxNjBkNWQxODY1MGYzOWFhNgpiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAY2U4M2E1NzBkOTQyNzQ1NDM5OTdhYTJmNTk3YWMzZDMzM2Q0OWMzYzEyMDM1YjhmYmEyN2U3ZmI3NGRlN2JmNwoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKUQpPQk13b3JtaG9sZS1udHQ6OWFkNDNiMDBmNGFmZTdhNTFhZjQzYmQzNjFkMDIzNWU5OGRmZmQ3ZDUzN2U0NmI1Yzk0ZjM2ZjAzOGJmYTJlNgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJANzAxNzZkNDU1ODU2YmE5MDA3MTI2MTA4NThkNzg3ZjkwMjViNWU5MjA2NmFhY2I4ZjVlZmRhYTAyYjRjM2VjMwrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAmLb5eZcNl9MMecTFv2HbolikaKKqpM9F7+pLzMQR5K3KEhIg9Jljkv4Ok0lsYfKatEangLbIJAzS0XybuIc3bH4SjQIKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5OQtGALUkYgYAQioKJgokCAESIE9LeDi9rtt6fRgGIvGyfkwIrd5QYAARxwpphVcfyBRNEB4=",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            namespace:
              "ntt:51fc78247f8b45b91904f951acccbca16c7edb0ca67d104160d5d18650f39aa6",
            admin:
              "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            nttCustody:
              "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            reserveCustodian:
              "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            chainId: "75",
            managerId: "0",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "ce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7",
            },
            transceiverEmitterId: "0",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              id: "wormhole-ntt:9ad43b00f4afe7a51af43bd361d0235e98dffd7d537e46b5c94f36f038bfa2e6",
            },
            tokenConfig: "BurnMint",
            tokenDecimals: "8",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "70176d455856ba900712610858d787f9025b5e92066aacb8f5efdaa02b4c3ec3",
            },
            peers: [
              [
                "2",
                {
                  managerAddress: {
                    tag: "NttManagerAddress",
                    value:
                      "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  transceiverAddress: {
                    tag: "EmitterAddress",
                    value:
                      "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  decimals: "18",
                },
              ],
            ],
            factory: {
              tag: "BurnMintFactoryCid",
              value:
                "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
            },
            paused: false,
            configEpoch: "1",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
          contractId:
            "004e2975129cc2b702e0193c2a2be8d4a9809def96e219b48c388ae26116beb9dbca121220e544c02d79e1dec033f83582784e665f7327360296ec876b6072d9e68e129556",
          createdEventBlob:
            "CgMyLjESngUKRQBOKXUSnMK3AuAZPCor6NSpgJ3vluIZtIw4iuJhFr6528oSEiDlRMAteeHewDP4NYJ4TmZfcyc2Apbsh2tgctnmjhKVVhINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAM2Q1ZDhmOTMxMjljNTE5NTMyZjBiMmNjNmRmNTQ2Y2FhODUzNTFlNmNiNDg5YWQxNmIwZDZkMGViMmE2YWM4ZAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OTkLRgC1JGIGAEIqCiYKJAgBEiCNssm1Qysxzge+ZhL0yroD9R9rOvGva9uWE+JCrUab1hAe",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            owner:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            emitterId: "0",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "3d5d8f93129c519532f0b2cc6df546caa85351e6cb489ad16b0d6d0eb2a6ac8d",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
          createdEventBlob:
            "CgMyLjESowkKRQD3PjPdLjOadIDMsGSZ7tgd1486GbeyBFjdSKRfOml6acoSEiAusXIJZhMThYbuCQJ/srq+Cdk3gCA7vSorAA7x5XasnxINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk51LTAtCRiBgBCKgomCiQIARIgsjv7A6mjPPfjFVYwXC2v/EL0WyxW7rJ4hD4BW6/nZ6EQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            chainId: "75",
            governanceChainId: "1",
            governanceContract: {
              tag: "EmitterAddress",
              value:
                "0000000000000000000000000000000000000000000000000000000000000004",
            },
            guardianSetIndex: "0",
            guardianSets: [
              [
                "0",
                {
                  members: [
                    {
                      address: {
                        tag: "GuardianAddress",
                        value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                      },
                      publicKey: {
                        tag: "GuardianPublicKey",
                        value:
                          "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                      },
                    },
                  ],
                },
              ],
            ],
            messageFee: "0",
            messageFeeGovernanceTimestampSeconds: null,
            feeInstrument: {
              admin:
                "SdkFeeInstrumentAdmin-s6-4f1df03a::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s6-9b3970be::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "committed canonical CoinFactory",
          templateId:
            "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
          createdEventBlob:
            "CgMyLjES0wMKRQCYtvl5lw2X0wx5xMW/YduiWKRooqqkz0Xv6kvMxBHkrcoSEiD0mWOS/g6TSWxh8pq0RqeAtsgkDNLRfJu4hzdsfhKNAhINdG9rZW4tY2lwMDA1NhpsCkAxMGIxNjEyMTUxYjQxN2IxNzgzMjM2OGNkMWQ5YmM5OWUwZGJhNTJjN2NhODQyYjY3MWY0NGIyZDYyMTY4NjJjEgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5aInntCRiBgBCKgomCiQIARIgo75lcGbTBQp828srcrL5cB80M9eQ4iklTAKMi3gyTuQQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          },
        },
      ],
      missing: [],
    },
    holdings: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 399,
              nodeId: 1,
              contractId:
                "0015bd1820cfd01ee644f059caf6d37f085f519453cbd335bfb7b0ea7f37b80a74ca121220941bc2d2039989dddec0b99ce2685b7bdec3d06946cac2e62f81c9c7815db4ba",
              templateId:
                "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                  id: "sdk-lock-s6",
                },
                owner:
                  "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                amount: "100.0000000000",
              },
              createdEventBlob: "",
              interfaceViews: [
                {
                  interfaceId:
                    "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
                  viewStatus: {
                    code: 0,
                    message: "",
                    details: [],
                  },
                  viewValue: {
                    owner:
                      "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                      id: "sdk-lock-s6",
                    },
                    amount: "100.0000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c",
                },
              ],
              witnessParties: [
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              ],
              signatories: [
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              ],
              observers: [],
              createdAt: "2026-12-08T19:54:20.160714Z",
              packageName: "token-cip0056",
              representativePackageId:
                "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMItwQSBIh3MV0=",
      },
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 402,
              nodeId: 10,
              contractId:
                "00682a471756217b9ccd3db42c86af789d3908827b94a321718513456f87d085f2ca121220f58858876961447a3f8b619f48e39720685ab80a2691da2ae0650ff9db8282ea",
              templateId:
                "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                  id: "wormhole-ntt:9ad43b00f4afe7a51af43bd361d0235e98dffd7d537e46b5c94f36f038bfa2e6",
                },
                owner:
                  "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                amount: "2.5000000000",
              },
              createdEventBlob: "",
              interfaceViews: [
                {
                  interfaceId:
                    "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
                  viewStatus: {
                    code: 0,
                    message: "",
                    details: [],
                  },
                  viewValue: {
                    owner:
                      "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                      id: "wormhole-ntt:9ad43b00f4afe7a51af43bd361d0235e98dffd7d537e46b5c94f36f038bfa2e6",
                    },
                    amount: "2.5000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c",
                },
              ],
              witnessParties: [
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              ],
              signatories: [
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              ],
              observers: [],
              createdAt: "2026-12-08T19:54:23.330720Z",
              packageName: "token-cip0056",
              representativePackageId:
                "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIvwQSBIh3MV0=",
      },
    ],
    transaction: {
      updateId:
        "12205b62cfc17384e013bf3dcb6f40fff7083a00851da724d444087827acc9a4ba01",
      commandId:
        "ntt-private-send-e403fa54dae2c925dd670c6d653ccb0dc847ff5ebddeab767cd0f18649bb8c48",
      workflowId: "",
      effectiveAt: "2026-12-08T19:54:29.260570Z",
      events: [
        {
          ExercisedEvent: {
            offset: 406,
            nodeId: 0,
            contractId:
              "00239ff14e7718e43deb7da39a8afcbee55d672b8d49f28cbe1c73f926b50552dfca121220d912f93c8291aeedf3a4f238a3471db3f6bdab1e20055c8aefb3b3c9accdfa39",
            templateId:
              "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              transceiverEmitterCid:
                "004e2975129cc2b702e0193c2a2be8d4a9809def96e219b48c388ae26116beb9dbca121220e544c02d79e1dec033f83582784e665f7327360296ec876b6072d9e68e129556",
              coreStateCid:
                "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
              ledgerCid: null,
              recipientChain: "2",
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000aa",
              },
              rawAmount: "100000000.0000000000",
              nonce: "1317429228",
              consistencyLevel: "0",
              inputHoldingCids: [
                "00682a471756217b9ccd3db42c86af789d3908827b94a321718513456f87d085f2ca121220f58858876961447a3f8b619f48e39720685ab80a2691da2ae0650ff9db8282ea",
              ],
              feeAllocation: null,
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
              expectedManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "ce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7",
              },
              expectedRecipientManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              },
            },
            actingParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 10,
            exerciseResult: {
              registrar:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              owner:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              emitterId: "0",
              sequence: "2",
              nonce: "1317429228",
              consistencyLevel: "0",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff10ce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f009100000000000000000000000000000000000000000000000000000000000000026e67d4732ece8a38be914e67d8d514cbdab8412b3643aed534b04fa0fb2420d0004f994e5454080000000005f5e10070176d455856ba900712610858d787f9025b5e92066aacb8f5efdaa02b4c3ec300000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
            },
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 406,
            nodeId: 3,
            contractId:
              "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
            templateId:
              "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "9cc2cbc838ef38dc2c7f34014c9c452bcf71b8e2a4f939235fc0b5d0924b185e:Splice.Api.Token.BurnMintV1:BurnMintFactory",
            choice: "BurnMintFactory_BurnMint",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                id: "wormhole-ntt:9ad43b00f4afe7a51af43bd361d0235e98dffd7d537e46b5c94f36f038bfa2e6",
              },
              inputHoldingCids: [
                "00682a471756217b9ccd3db42c86af789d3908827b94a321718513456f87d085f2ca121220f58858876961447a3f8b619f48e39720685ab80a2691da2ae0650ff9db8282ea",
              ],
              outputs: [
                {
                  owner:
                    "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                  amount: "1.5000000000",
                  context: {
                    values: {},
                  },
                },
              ],
              extraActors: [
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              ],
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 6,
            exerciseResult: {
              outputCids: [
                "00133c3455b9d8e5a3695791674497b35ab27736a098acf1002363e84302ec773cca12122003eab62b68b1e00bc65924db99f7ba25d5ada7542ecd44b26c2f32286b6d18c3",
              ],
            },
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 406,
            nodeId: 5,
            contractId:
              "00682a471756217b9ccd3db42c86af789d3908827b94a321718513456f87d085f2ca121220f58858876961447a3f8b619f48e39720685ab80a2691da2ae0650ff9db8282ea",
            templateId:
              "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.Coin:Coin",
            interfaceId:
              "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
            choice: "Archive",
            choiceArgument: {},
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 5,
            exerciseResult: {},
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: true,
          },
        },
        {
          CreatedEvent: {
            offset: 406,
            nodeId: 6,
            contractId:
              "00133c3455b9d8e5a3695791674497b35ab27736a098acf1002363e84302ec773cca12122003eab62b68b1e00bc65924db99f7ba25d5ada7542ecd44b26c2f32286b6d18c3",
            templateId:
              "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                id: "wormhole-ntt:9ad43b00f4afe7a51af43bd361d0235e98dffd7d537e46b5c94f36f038bfa2e6",
              },
              owner:
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              amount: "1.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            observers: [],
            createdAt: "2026-12-08T19:54:29.260570Z",
            packageName: "token-cip0056",
            representativePackageId:
              "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c",
            acsDelta: true,
          },
        },
        {
          ExercisedEvent: {
            offset: 406,
            nodeId: 7,
            contractId:
              "004e2975129cc2b702e0193c2a2be8d4a9809def96e219b48c388ae26116beb9dbca121220e544c02d79e1dec033f83582784e665f7327360296ec876b6072d9e68e129556",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
            interfaceId: null,
            choice: "PublishMessage",
            choiceArgument: {
              nonce: "1317429228",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff10ce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f009100000000000000000000000000000000000000000000000000000000000000026e67d4732ece8a38be914e67d8d514cbdab8412b3643aed534b04fa0fb2420d0004f994e5454080000000005f5e10070176d455856ba900712610858d787f9025b5e92066aacb8f5efdaa02b4c3ec300000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
              consistencyLevel: "0",
              coreStateCid:
                "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
              payer:
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 10,
            exerciseResult: {
              _1: "00b200b31b729f07ccd17aeb8becacc60b2b396eca0751f435519155a0387189b8ca121220f90535192ef553e655b1be3b7c53d1b8a0a8f7f8cf5027d43a3f9130e4d87ee5",
              _2: {
                registrar:
                  "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                owner:
                  "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                emitterId: "0",
                sequence: "2",
                nonce: "1317429228",
                consistencyLevel: "0",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff10ce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f009100000000000000000000000000000000000000000000000000000000000000026e67d4732ece8a38be914e67d8d514cbdab8412b3643aed534b04fa0fb2420d0004f994e5454080000000005f5e10070176d455856ba900712610858d787f9025b5e92066aacb8f5efdaa02b4c3ec300000000000000000000000000000000000000000000000000000000000000aa00020000",
                },
              },
            },
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 406,
            nodeId: 8,
            contractId:
              "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            },
            actingParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 8,
            exerciseResult:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 406,
            nodeId: 9,
            contractId:
              "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "ChargeMessageFee",
            choiceArgument: {
              payer:
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            },
            actingParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 9,
            exerciseResult:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 406,
            nodeId: 10,
            contractId:
              "00b200b31b729f07ccd17aeb8becacc60b2b396eca0751f435519155a0387189b8ca121220f90535192ef553e655b1be3b7c53d1b8a0a8f7f8cf5027d43a3f9130e4d87ee5",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              owner:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              emitterId: "0",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "3d5d8f93129c519532f0b2cc6df546caa85351e6cb489ad16b0d6d0eb2a6ac8d",
              },
              sequence: "3",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            observers: [],
            createdAt: "2026-12-08T19:54:29.260570Z",
            packageName: "wormhole-core",
            representativePackageId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225",
            acsDelta: false,
          },
        },
      ],
      offset: 406,
      synchronizerId:
        "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
      traceContext: {
        traceparent: "00-301f7ef84ef5824efc4c4d0e6ae0743b-76d26c76c02d002d-03",
        tracestate: null,
      },
      recordTime: "2026-12-08T19:54:29.273726Z",
      externalTransactionHash: null,
      paidTrafficCost: 0,
      transactionHash: null,
    },
  },
  lockTransfer: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00c2374db4bde91c8251367f30da796d870903b9d6071824e9cde8a503e0f24f33ca12122017d0f136c4a20cfb88e27d89a3bf424c4f5b7bd8d34a664e5205b40fd8c697fc",
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              transceiverEmitterCid:
                "002a607f8f149b3fc125b92ff059ad68987896951d017acac5d2fa71bf6718e73fca1212202ce9ea1de53d2d6afbbe93b97fae1f61a58ae9e654b09716a2df0899a7a8c467",
              coreStateCid:
                "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
              ledgerCid:
                "002e88cbcb5972037ddbd1765600a29815eba37bd5d959b4955d91f5f77a7c7696ca121220901a7b5a416796c0d9cd065deec3529301eeda153ecc89ff34499f1dfe964cb3",
              recipientChain: "2",
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000aa",
              },
              rawAmount: "15000000000",
              nonce: "7",
              consistencyLevel: "0",
              inputHoldingCids: [
                "0015bd1820cfd01ee644f059caf6d37f085f519453cbd335bfb7b0ea7f37b80a74ca121220941bc2d2039989dddec0b99ce2685b7bdec3d06946cac2e62f81c9c7815db4ba",
              ],
              feeAllocation: null,
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "00b5dcb9b29b47d9d31cd48b6183e79b9eceffb0633c0383bfbcfb94ce2dcafda6ca121220f6243473ffffa225c629a56a72a9695d5492aec5c6f4a6a2f56915dd89a6ba6e",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
              expectedManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "c37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6",
              },
              expectedRecipientManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              },
            },
          },
        },
      ],
      commandId:
        "ntt-private-send-0a469012887e76c60f39e5733d5c9e5c670464cdf9a5c2dd85b80f3b73af620d",
      actAs: [
        "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
      ],
      disclosedContracts: [
        {
          templateId:
            "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00c2374db4bde91c8251367f30da796d870903b9d6071824e9cde8a503e0f24f33ca12122017d0f136c4a20cfb88e27d89a3bf424c4f5b7bd8d34a664e5205b40fd8c697fc",
          createdEventBlob:
            "CgMyLjES0wwKRQDCN020vekcglE2fzDaeW2HCQO51gcYJOnN6KUD4PJPM8oSEiAX0PE2xKIM+4jifYmjv0JMT1t72NNKZk5SBbQP2MaX/BIDbnR0GmYKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6YzlhYTVmY2QwNDg0ZjEzMzNlOWZjM2I3ZjdiNjdlY2M0ZGNkMTU0YWYyMTU1MDYxMjMwYTZjYjNiNTBiMTMzNQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKYwphOl9TZGtOdHRDdXN0b2R5LXM2LWM4MTJhNzZkOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQGMzN2M4NDgxMmYyMTc5N2U3NjZhZWUyODMwNzQxOWE2ZTY3NzNjNDZmODk1NDhkOTYzZjI5OTk0OTc3ZmEwZjYKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKDwoNQgtzZGstbG9jay1zNgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkAxOWQ4NGI5MzNmM2ZkOWQwZDQyNDRlYjA1MzkzN2ZiOTQ2ZDkzYTRlM2NlNGU3MTVlNzdmOTA4YTZlMDBiMmEwCtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQCYtvl5lw2X0wx5xMW/YduiWKRooqqkz0Xv6kvMxBHkrcoSEiD0mWOS/g6TSWxh8pq0RqeAtsgkDNLRfJu4hzdsfhKNAgoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OSpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5VcgctSRiBgBCKgomCiQIARIgoFgruR8+Oh4W+zAJOy931RdFeMIKdR0rA18qLIfqokQQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
          contractId:
            "002a607f8f149b3fc125b92ff059ad68987896951d017acac5d2fa71bf6718e73fca1212202ce9ea1de53d2d6afbbe93b97fae1f61a58ae9e654b09716a2df0899a7a8c467",
          createdEventBlob:
            "CgMyLjESngUKRQAqYH+PFJs/wSW5L/BZrWiYeJaVHQF6ysXS+nG/ZxjnP8oSEiAs6eod5T0tavu+k7l/rh9hpYrp5lSwlxai3wiZp6jEZxINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYAgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJANWNlNzNlNzZmYzI2Yjg1OTQzNTNkNGFlMTRjYjJhN2I0YWM5MWQ3NWY4MTc0MWY5M2Q1OTk1OGJlMjllZmQ3OQoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OTlsjRe1JGIGAEIqCiYKJAgBEiC++kM7pu7AzfoAx0LDpzZL0b4ror0/34PNrejk/E/H6BAe",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
          createdEventBlob:
            "CgMyLjESowkKRQD3PjPdLjOadIDMsGSZ7tgd1486GbeyBFjdSKRfOml6acoSEiAusXIJZhMThYbuCQJ/srq+Cdk3gCA7vSorAA7x5XasnxINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk51LTAtCRiBgBCKgomCiQIARIgsjv7A6mjPPfjFVYwXC2v/EL0WyxW7rJ4hD4BW6/nZ6EQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
        {
          templateId:
            "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "002e88cbcb5972037ddbd1765600a29815eba37bd5d959b4955d91f5f77a7c7696ca121220901a7b5a416796c0d9cd065deec3529301eeda153ecc89ff34499f1dfe964cb3",
          createdEventBlob:
            "CgMyLjESqAUKRQAuiMvLWXIDfdvRdlYAopgV66N71dlZtJVdkfX3enx2lsoSEiCQGntaQWeWwNnNBl3uw1KTAe7aFT7Mif80SZ8d/pZMsxIDbnR0GmcKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyItICas8CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQGMzN2M4NDgxMmYyMTc5N2U3NjZhZWUyODMwNzQxOWE2ZTY3NzNjNDZmODk1NDhkOTYzZjI5OTk0OTc3ZmEwZjYKEAoOMgwwLjAwMDAwMDAwMDAKBAoCWgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5VcgctSRiBgBCKgomCiQIARIgzU065wLMWflUTbhmswLh6MjQ2AvQwSnbyMb8wWsp0v4QHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
        {
          templateId:
            "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
          createdEventBlob:
            "CgMyLjES0wMKRQCYtvl5lw2X0wx5xMW/YduiWKRooqqkz0Xv6kvMxBHkrcoSEiD0mWOS/g6TSWxh8pq0RqeAtsgkDNLRfJu4hzdsfhKNAhINdG9rZW4tY2lwMDA1NhpsCkAxMGIxNjEyMTUxYjQxN2IxNzgzMjM2OGNkMWQ5YmM5OWUwZGJhNTJjN2NhODQyYjY3MWY0NGIyZDYyMTY4NjJjEgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5aInntCRiBgBCKgomCiQIARIgo75lcGbTBQp828srcrL5cB80M9eQ4iklTAKMi3gyTuQQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
        {
          templateId:
            "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "00b5dcb9b29b47d9d31cd48b6183e79b9eceffb0633c0383bfbcfb94ce2dcafda6ca121220f6243473ffffa225c629a56a72a9695d5492aec5c6f4a6a2f56915dd89a6ba6e",
          createdEventBlob:
            "CgMyLjESvQUKRQC13Lmym0fZ0xzUi2GD55uezv+wYzwDg7+8+5TOLcr9psoSEiD2JDRz//+iJcYppWpyqWldVJKuxcb0pqL1aRXdiaa6bhINdG9rZW4tY2lwMDA1Nhp1CkAxMGIxNjEyMTUxYjQxN2IxNzgzMjM2OGNkMWQ5YmM5OWUwZGJhNTJjN2NhODQyYjY3MWY0NGIyZDYyMTY4NjJjEgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIu4BausBCmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKDwoNQgtzZGstbG9jay1zNipfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk52yQ6tSRiBgBCKgomCiQIARIgY5PLs46tZlTtdO2cIfGEigUrG0E7eNWfzlnVPYo9/BsQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
      ],
      synchronizerId:
        "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
      packageIdSelectionPreference: [
        "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93",
      ],
    },
    flowUrl:
      "/v1/flows/transfer?manager=c37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00c2374db4bde91c8251367f30da796d870903b9d6071824e9cde8a503e0f24f33ca12122017d0f136c4a20cfb88e27d89a3bf424c4f5b7bd8d34a664e5205b40fd8c697fc",
          createdEventBlob:
            "CgMyLjES0wwKRQDCN020vekcglE2fzDaeW2HCQO51gcYJOnN6KUD4PJPM8oSEiAX0PE2xKIM+4jifYmjv0JMT1t72NNKZk5SBbQP2MaX/BIDbnR0GmYKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6YzlhYTVmY2QwNDg0ZjEzMzNlOWZjM2I3ZjdiNjdlY2M0ZGNkMTU0YWYyMTU1MDYxMjMwYTZjYjNiNTBiMTMzNQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKYwphOl9TZGtOdHRDdXN0b2R5LXM2LWM4MTJhNzZkOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQGMzN2M4NDgxMmYyMTc5N2U3NjZhZWUyODMwNzQxOWE2ZTY3NzNjNDZmODk1NDhkOTYzZjI5OTk0OTc3ZmEwZjYKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKDwoNQgtzZGstbG9jay1zNgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkAxOWQ4NGI5MzNmM2ZkOWQwZDQyNDRlYjA1MzkzN2ZiOTQ2ZDkzYTRlM2NlNGU3MTVlNzdmOTA4YTZlMDBiMmEwCtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQCYtvl5lw2X0wx5xMW/YduiWKRooqqkz0Xv6kvMxBHkrcoSEiD0mWOS/g6TSWxh8pq0RqeAtsgkDNLRfJu4hzdsfhKNAgoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OSpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5VcgctSRiBgBCKgomCiQIARIgoFgruR8+Oh4W+zAJOy931RdFeMIKdR0rA18qLIfqokQQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            namespace:
              "ntt:c9aa5fcd0484f1333e9fc3b7f7b67ecc4dcd154af2155061230a6cb3b50b1335",
            admin:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            nttCustody:
              "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            reserveCustodian:
              "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            chainId: "75",
            managerId: "1",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "c37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6",
            },
            transceiverEmitterId: "1",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              id: "sdk-lock-s6",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "19d84b933f3fd9d0d4244eb053937fb946d93a4e3ce4e715e77f908a6e00b2a0",
            },
            peers: [
              [
                "2",
                {
                  managerAddress: {
                    tag: "NttManagerAddress",
                    value:
                      "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  transceiverAddress: {
                    tag: "EmitterAddress",
                    value:
                      "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  decimals: "18",
                },
              ],
            ],
            factory: {
              tag: "TransferFactoryCid",
              value:
                "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
            },
            paused: false,
            configEpoch: "2",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
          contractId:
            "002a607f8f149b3fc125b92ff059ad68987896951d017acac5d2fa71bf6718e73fca1212202ce9ea1de53d2d6afbbe93b97fae1f61a58ae9e654b09716a2df0899a7a8c467",
          createdEventBlob:
            "CgMyLjESngUKRQAqYH+PFJs/wSW5L/BZrWiYeJaVHQF6ysXS+nG/ZxjnP8oSEiAs6eod5T0tavu+k7l/rh9hpYrp5lSwlxai3wiZp6jEZxINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYAgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJANWNlNzNlNzZmYzI2Yjg1OTQzNTNkNGFlMTRjYjJhN2I0YWM5MWQ3NWY4MTc0MWY5M2Q1OTk1OGJlMjllZmQ3OQoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OTlsjRe1JGIGAEIqCiYKJAgBEiC++kM7pu7AzfoAx0LDpzZL0b4ror0/34PNrejk/E/H6BAe",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            owner:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            emitterId: "1",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "5ce73e76fc26b8594353d4ae14cb2a7b4ac91d75f81741f93d59958be29efd79",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
          createdEventBlob:
            "CgMyLjESowkKRQD3PjPdLjOadIDMsGSZ7tgd1486GbeyBFjdSKRfOml6acoSEiAusXIJZhMThYbuCQJ/srq+Cdk3gCA7vSorAA7x5XasnxINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk51LTAtCRiBgBCKgomCiQIARIgsjv7A6mjPPfjFVYwXC2v/EL0WyxW7rJ4hD4BW6/nZ6EQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            chainId: "75",
            governanceChainId: "1",
            governanceContract: {
              tag: "EmitterAddress",
              value:
                "0000000000000000000000000000000000000000000000000000000000000004",
            },
            guardianSetIndex: "0",
            guardianSets: [
              [
                "0",
                {
                  members: [
                    {
                      address: {
                        tag: "GuardianAddress",
                        value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                      },
                      publicKey: {
                        tag: "GuardianPublicKey",
                        value:
                          "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                      },
                    },
                  ],
                },
              ],
            ],
            messageFee: "0",
            messageFeeGovernanceTimestampSeconds: null,
            feeInstrument: {
              admin:
                "SdkFeeInstrumentAdmin-s6-4f1df03a::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s6-9b3970be::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "002e88cbcb5972037ddbd1765600a29815eba37bd5d959b4955d91f5f77a7c7696ca121220901a7b5a416796c0d9cd065deec3529301eeda153ecc89ff34499f1dfe964cb3",
          createdEventBlob:
            "CgMyLjESqAUKRQAuiMvLWXIDfdvRdlYAopgV66N71dlZtJVdkfX3enx2lsoSEiCQGntaQWeWwNnNBl3uw1KTAe7aFT7Mif80SZ8d/pZMsxIDbnR0GmcKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyItICas8CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQGMzN2M4NDgxMmYyMTc5N2U3NjZhZWUyODMwNzQxOWE2ZTY3NzNjNDZmODk1NDhkOTYzZjI5OTk0OTc3ZmEwZjYKEAoOMgwwLjAwMDAwMDAwMDAKBAoCWgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5VcgctSRiBgBCKgomCiQIARIgzU065wLMWflUTbhmswLh6MjQ2AvQwSnbyMb8wWsp0v4QHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            admin:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "c37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6",
            },
            balance: "0.0000000000",
            custodyHoldingCids: [],
          },
        },
        {
          role: "committed TransferFactory",
          templateId:
            "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
          createdEventBlob:
            "CgMyLjES0wMKRQCYtvl5lw2X0wx5xMW/YduiWKRooqqkz0Xv6kvMxBHkrcoSEiD0mWOS/g6TSWxh8pq0RqeAtsgkDNLRfJu4hzdsfhKNAhINdG9rZW4tY2lwMDA1NhpsCkAxMGIxNjEyMTUxYjQxN2IxNzgzMjM2OGNkMWQ5YmM5OWUwZGJhNTJjN2NhODQyYjY3MWY0NGIyZDYyMTY4NjJjEgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5aInntCRiBgBCKgomCiQIARIgo75lcGbTBQp828srcrL5cB80M9eQ4iklTAKMi3gyTuQQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          },
        },
        {
          role: "custodian TransferPreapproval",
          templateId:
            "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "00b5dcb9b29b47d9d31cd48b6183e79b9eceffb0633c0383bfbcfb94ce2dcafda6ca121220f6243473ffffa225c629a56a72a9695d5492aec5c6f4a6a2f56915dd89a6ba6e",
          createdEventBlob:
            "CgMyLjESvQUKRQC13Lmym0fZ0xzUi2GD55uezv+wYzwDg7+8+5TOLcr9psoSEiD2JDRz//+iJcYppWpyqWldVJKuxcb0pqL1aRXdiaa6bhINdG9rZW4tY2lwMDA1Nhp1CkAxMGIxNjEyMTUxYjQxN2IxNzgzMjM2OGNkMWQ5YmM5OWUwZGJhNTJjN2NhODQyYjY3MWY0NGIyZDYyMTY4NjJjEgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIu4BausBCmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKDwoNQgtzZGstbG9jay1zNipfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk52yQ6tSRiBgBCKgomCiQIARIgY5PLs46tZlTtdO2cIfGEigUrG0E7eNWfzlnVPYo9/BsQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            owner:
              "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              id: "sdk-lock-s6",
            },
          },
        },
      ],
      missing: [],
    },
    holdings: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 399,
              nodeId: 1,
              contractId:
                "0015bd1820cfd01ee644f059caf6d37f085f519453cbd335bfb7b0ea7f37b80a74ca121220941bc2d2039989dddec0b99ce2685b7bdec3d06946cac2e62f81c9c7815db4ba",
              templateId:
                "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                  id: "sdk-lock-s6",
                },
                owner:
                  "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                amount: "100.0000000000",
              },
              createdEventBlob: "",
              interfaceViews: [
                {
                  interfaceId:
                    "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
                  viewStatus: {
                    code: 0,
                    message: "",
                    details: [],
                  },
                  viewValue: {
                    owner:
                      "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                      id: "sdk-lock-s6",
                    },
                    amount: "100.0000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c",
                },
              ],
              witnessParties: [
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              ],
              signatories: [
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              ],
              observers: [],
              createdAt: "2026-12-08T19:54:20.160714Z",
              packageName: "token-cip0056",
              representativePackageId:
                "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMItwQSBEyWMq4=",
      },
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 406,
              nodeId: 6,
              contractId:
                "00133c3455b9d8e5a3695791674497b35ab27736a098acf1002363e84302ec773cca12122003eab62b68b1e00bc65924db99f7ba25d5ada7542ecd44b26c2f32286b6d18c3",
              templateId:
                "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                  id: "wormhole-ntt:9ad43b00f4afe7a51af43bd361d0235e98dffd7d537e46b5c94f36f038bfa2e6",
                },
                owner:
                  "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                amount: "1.5000000000",
              },
              createdEventBlob: "",
              interfaceViews: [
                {
                  interfaceId:
                    "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
                  viewStatus: {
                    code: 0,
                    message: "",
                    details: [],
                  },
                  viewValue: {
                    owner:
                      "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                      id: "wormhole-ntt:9ad43b00f4afe7a51af43bd361d0235e98dffd7d537e46b5c94f36f038bfa2e6",
                    },
                    amount: "1.5000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c",
                },
              ],
              witnessParties: [
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              ],
              signatories: [
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              ],
              observers: [],
              createdAt: "2026-12-08T19:54:29.260570Z",
              packageName: "token-cip0056",
              representativePackageId:
                "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIwwQSBEyWMq4=",
      },
    ],
    transaction: {
      updateId:
        "12209bf0025f4c4996a7e868c91acfa81da4248925d59e730e2d8ac5ca7b2a4a39b9",
      commandId:
        "ntt-private-send-0a469012887e76c60f39e5733d5c9e5c670464cdf9a5c2dd85b80f3b73af620d",
      workflowId: "",
      effectiveAt: "2026-12-08T19:54:29.705422Z",
      events: [
        {
          ExercisedEvent: {
            offset: 409,
            nodeId: 0,
            contractId:
              "00c2374db4bde91c8251367f30da796d870903b9d6071824e9cde8a503e0f24f33ca12122017d0f136c4a20cfb88e27d89a3bf424c4f5b7bd8d34a664e5205b40fd8c697fc",
            templateId:
              "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              transceiverEmitterCid:
                "002a607f8f149b3fc125b92ff059ad68987896951d017acac5d2fa71bf6718e73fca1212202ce9ea1de53d2d6afbbe93b97fae1f61a58ae9e654b09716a2df0899a7a8c467",
              coreStateCid:
                "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
              ledgerCid:
                "002e88cbcb5972037ddbd1765600a29815eba37bd5d959b4955d91f5f77a7c7696ca121220901a7b5a416796c0d9cd065deec3529301eeda153ecc89ff34499f1dfe964cb3",
              recipientChain: "2",
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000aa",
              },
              rawAmount: "15000000000.0000000000",
              nonce: "7",
              consistencyLevel: "0",
              inputHoldingCids: [
                "0015bd1820cfd01ee644f059caf6d37f085f519453cbd335bfb7b0ea7f37b80a74ca121220941bc2d2039989dddec0b99ce2685b7bdec3d06946cac2e62f81c9c7815db4ba",
              ],
              feeAllocation: null,
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "00b5dcb9b29b47d9d31cd48b6183e79b9eceffb0633c0383bfbcfb94ce2dcafda6ca121220f6243473ffffa225c629a56a72a9695d5492aec5c6f4a6a2f56915dd89a6ba6e",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
              expectedManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "c37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6",
              },
              expectedRecipientManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              },
            },
            actingParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 16,
            exerciseResult: {
              registrar:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              owner:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              emitterId: "1",
              sequence: "2",
              nonce: "7",
              consistencyLevel: "0",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff10c37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f009100000000000000000000000000000000000000000000000000000000000000026e67d4732ece8a38be914e67d8d514cbdab8412b3643aed534b04fa0fb2420d0004f994e5454080000000008f0d18019d84b933f3fd9d0d4244eb053937fb946d93a4e3ce4e715e77f908a6e00b2a000000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
            },
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 409,
            nodeId: 4,
            contractId:
              "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
            templateId:
              "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "55ba4deb0ad4662c4168b39859738a0e91388d252286480c7331b3f71a517281:Splice.Api.Token.TransferInstructionV1:TransferFactory",
            choice: "TransferFactory_Transfer",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              transfer: {
                sender:
                  "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                receiver:
                  "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                amount: "1.5000000000",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                  id: "sdk-lock-s6",
                },
                requestedAt: "2026-12-08T19:54:29.705422Z",
                executeBefore: "2026-12-09T19:54:29.705422Z",
                inputHoldingCids: [
                  "0015bd1820cfd01ee644f059caf6d37f085f519453cbd335bfb7b0ea7f37b80a74ca121220941bc2d2039989dddec0b99ce2685b7bdec3d06946cac2e62f81c9c7815db4ba",
                ],
                meta: {
                  values: {},
                },
              },
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "00b5dcb9b29b47d9d31cd48b6183e79b9eceffb0633c0383bfbcfb94ce2dcafda6ca121220f6243473ffffa225c629a56a72a9695d5492aec5c6f4a6a2f56915dd89a6ba6e",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 9,
            exerciseResult: {
              output: {
                tag: "TransferInstructionResult_Completed",
                value: {
                  receiverHoldingCids: [
                    "0080458ced504b0662d4bc0ec56b373bf5e4dc29bcf7ba4cbe0953777a90176f49ca1212200b5f17fe2fc440b98a5ceb9dc2cf901798445b925cf45b8621bf0c1b19f44f9e",
                  ],
                },
              },
              senderChangeCids: [
                "0017ff9b173f80109e60fcab75824bc7917dff37220748bf17c013054f5c6db076ca121220703e9f54724048168ae1d5721e75e1430b79d75ecf85fe3634d34eff53263454",
              ],
              meta: {
                values: {},
              },
            },
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 409,
            nodeId: 6,
            contractId:
              "0015bd1820cfd01ee644f059caf6d37f085f519453cbd335bfb7b0ea7f37b80a74ca121220941bc2d2039989dddec0b99ce2685b7bdec3d06946cac2e62f81c9c7815db4ba",
            templateId:
              "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.Coin:Coin",
            interfaceId:
              "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
            choice: "Archive",
            choiceArgument: {},
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 6,
            exerciseResult: {},
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: true,
          },
        },
        {
          CreatedEvent: {
            offset: 409,
            nodeId: 7,
            contractId:
              "0017ff9b173f80109e60fcab75824bc7917dff37220748bf17c013054f5c6db076ca121220703e9f54724048168ae1d5721e75e1430b79d75ecf85fe3634d34eff53263454",
            templateId:
              "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                id: "sdk-lock-s6",
              },
              owner:
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              amount: "98.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            observers: [],
            createdAt: "2026-12-08T19:54:29.705422Z",
            packageName: "token-cip0056",
            representativePackageId:
              "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c",
            acsDelta: true,
          },
        },
        {
          ExercisedEvent: {
            offset: 409,
            nodeId: 8,
            contractId:
              "00b5dcb9b29b47d9d31cd48b6183e79b9eceffb0633c0383bfbcfb94ce2dcafda6ca121220f6243473ffffa225c629a56a72a9695d5492aec5c6f4a6a2f56915dd89a6ba6e",
            templateId:
              "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.CoinTransfer:TransferPreapproval",
            interfaceId: null,
            choice: "TransferPreapproval_Receive",
            choiceArgument: {
              receiver:
                "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              amount: "1.5000000000",
              expectedInstrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                id: "sdk-lock-s6",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 9,
            exerciseResult:
              "0080458ced504b0662d4bc0ec56b373bf5e4dc29bcf7ba4cbe0953777a90176f49ca1212200b5f17fe2fc440b98a5ceb9dc2cf901798445b925cf45b8621bf0c1b19f44f9e",
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 409,
            nodeId: 9,
            contractId:
              "0080458ced504b0662d4bc0ec56b373bf5e4dc29bcf7ba4cbe0953777a90176f49ca1212200b5f17fe2fc440b98a5ceb9dc2cf901798445b925cf45b8621bf0c1b19f44f9e",
            templateId:
              "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                id: "sdk-lock-s6",
              },
              owner:
                "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              amount: "1.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            observers: [],
            createdAt: "2026-12-08T19:54:29.705422Z",
            packageName: "token-cip0056",
            representativePackageId:
              "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 409,
            nodeId: 11,
            contractId:
              "002e88cbcb5972037ddbd1765600a29815eba37bd5d959b4955d91f5f77a7c7696ca121220901a7b5a416796c0d9cd065deec3529301eeda153ecc89ff34499f1dfe964cb3",
            templateId:
              "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Ledger:LockedLedger",
            interfaceId: null,
            choice: "Credit",
            choiceArgument: {
              amount: "1.5000000000",
              newCustodyHoldingCids: [
                "0080458ced504b0662d4bc0ec56b373bf5e4dc29bcf7ba4cbe0953777a90176f49ca1212200b5f17fe2fc440b98a5ceb9dc2cf901798445b925cf45b8621bf0c1b19f44f9e",
              ],
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 12,
            exerciseResult:
              "0034a20bf60a12bfeeedcd7ff5c67bb27c638262dcda856c0f74a64c267200fa19ca12122065eac9eaf9bd5dc87c71a238bd1bbd7f2f9537ed7ae7a52cf4a6ab02f3d9c1d4",
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 409,
            nodeId: 12,
            contractId:
              "0034a20bf60a12bfeeedcd7ff5c67bb27c638262dcda856c0f74a64c267200fa19ca12122065eac9eaf9bd5dc87c71a238bd1bbd7f2f9537ed7ae7a52cf4a6ab02f3d9c1d4",
            templateId:
              "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Ledger:LockedLedger",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              admin:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "c37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6",
              },
              balance: "1.5000000000",
              custodyHoldingCids: [
                "0080458ced504b0662d4bc0ec56b373bf5e4dc29bcf7ba4cbe0953777a90176f49ca1212200b5f17fe2fc440b98a5ceb9dc2cf901798445b925cf45b8621bf0c1b19f44f9e",
              ],
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            observers: [],
            createdAt: "2026-12-08T19:54:29.705422Z",
            packageName: "ntt",
            representativePackageId:
              "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 409,
            nodeId: 13,
            contractId:
              "002a607f8f149b3fc125b92ff059ad68987896951d017acac5d2fa71bf6718e73fca1212202ce9ea1de53d2d6afbbe93b97fae1f61a58ae9e654b09716a2df0899a7a8c467",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
            interfaceId: null,
            choice: "PublishMessage",
            choiceArgument: {
              nonce: "7",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff10c37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f009100000000000000000000000000000000000000000000000000000000000000026e67d4732ece8a38be914e67d8d514cbdab8412b3643aed534b04fa0fb2420d0004f994e5454080000000008f0d18019d84b933f3fd9d0d4244eb053937fb946d93a4e3ce4e715e77f908a6e00b2a000000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
              consistencyLevel: "0",
              coreStateCid:
                "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
              payer:
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 16,
            exerciseResult: {
              _1: "00dc5c81d2f484d8bf9dbc7583d45d9c6de0abb77c1f0dfa26210608a75e8bddbaca121220193248669e09c9c2ec6778b7f55a76365730c5c03b3e19343c1d7d0a9b140bb1",
              _2: {
                registrar:
                  "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                owner:
                  "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                emitterId: "1",
                sequence: "2",
                nonce: "7",
                consistencyLevel: "0",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff10c37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f009100000000000000000000000000000000000000000000000000000000000000026e67d4732ece8a38be914e67d8d514cbdab8412b3643aed534b04fa0fb2420d0004f994e5454080000000008f0d18019d84b933f3fd9d0d4244eb053937fb946d93a4e3ce4e715e77f908a6e00b2a000000000000000000000000000000000000000000000000000000000000000aa00020000",
                },
              },
            },
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 409,
            nodeId: 14,
            contractId:
              "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            },
            actingParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 14,
            exerciseResult:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 409,
            nodeId: 15,
            contractId:
              "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "ChargeMessageFee",
            choiceArgument: {
              payer:
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            },
            actingParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 15,
            exerciseResult:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 409,
            nodeId: 16,
            contractId:
              "00dc5c81d2f484d8bf9dbc7583d45d9c6de0abb77c1f0dfa26210608a75e8bddbaca121220193248669e09c9c2ec6778b7f55a76365730c5c03b3e19343c1d7d0a9b140bb1",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              owner:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              emitterId: "1",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "5ce73e76fc26b8594353d4ae14cb2a7b4ac91d75f81741f93d59958be29efd79",
              },
              sequence: "3",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            observers: [],
            createdAt: "2026-12-08T19:54:29.705422Z",
            packageName: "wormhole-core",
            representativePackageId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225",
            acsDelta: false,
          },
        },
      ],
      offset: 409,
      synchronizerId:
        "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
      traceContext: {
        traceparent: "00-272fcfddeec374ca9a46de0065238bf3-cd642eeba1e59c63-03",
        tracestate: null,
      },
      recordTime: "2026-12-08T19:54:29.719187Z",
      externalTransactionHash: null,
      paidTrafficCost: 0,
      transactionHash: null,
    },
  },
  mint: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00239ff14e7718e43deb7da39a8afcbee55d672b8d49f28cbe1c73f926b50552dfca121220d912f93c8291aeedf3a4f238a3471db3f6bdab1e20055c8aefb3b3c9accdfa39",
            choice: "Mint",
            choiceArgument: {
              executor:
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              coreStateCid:
                "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
              replayNodeCid:
                "00dc8fd88a93dbdc9201f99c628d065d6a587b64643bbb77604848a26d8dcc4ef7ca1212208bfe41ae3b591e07f3ea518064fcf5fc536984601f4270e5b2dfbd59c76b9e1b",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "010000000001000c4c3d0ae859ed25fbf72a5ebb1ba430e359c00be46da518f3b8865cbe56af35714320691d905d11497521dd9d0abcd6c7b6e571cdef0dc533d451c6c0fdcc07016b18606f000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00066224b57a4f89c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0fce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7009100000000000000000000000000000000000000000000000000066224b57a4f8900000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd6e67d4732ece8a38be914e67d8d514cbdab8412b3643aed534b04fa0fb2420d0004b0000",
              },
              recipient:
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              depositPreapprovalCid:
                "00a4169f1a3af6f874e1ccfc2f0aad80a6c4ba23567cf82b4cc103343fbac99b9eca1212205f29c2f6044b431514a265f1f61d64f7ab8f6b99e1f58d74b8bf6134abe645e3",
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
            },
          },
        },
      ],
      commandId:
        "ntt-private-redeem-b879cbb9af0e625c17d91132af048ed0ebfd8b64fafb8dd683e269144b4e9279",
      actAs: [
        "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
      ],
      disclosedContracts: [
        {
          templateId:
            "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00239ff14e7718e43deb7da39a8afcbee55d672b8d49f28cbe1c73f926b50552dfca121220d912f93c8291aeedf3a4f238a3471db3f6bdab1e20055c8aefb3b3c9accdfa39",
          createdEventBlob:
            "CgMyLjES6g0KRQAjn/FOdxjkPet9o5qK/L7lXWcrjUnyjL4cc/kmtQVS38oSEiDZEvk8gpGu7fOk8jijRx2z9r2rHiAFXIrvs7PJrM36ORIDbnR0GmYKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NTFmYzc4MjQ3ZjhiNDViOTE5MDRmOTUxYWNjY2JjYTE2YzdlZGIwY2E2N2QxMDQxNjBkNWQxODY1MGYzOWFhNgpiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAY2U4M2E1NzBkOTQyNzQ1NDM5OTdhYTJmNTk3YWMzZDMzM2Q0OWMzYzEyMDM1YjhmYmEyN2U3ZmI3NGRlN2JmNwoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKUQpPQk13b3JtaG9sZS1udHQ6OWFkNDNiMDBmNGFmZTdhNTFhZjQzYmQzNjFkMDIzNWU5OGRmZmQ3ZDUzN2U0NmI1Yzk0ZjM2ZjAzOGJmYTJlNgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJANzAxNzZkNDU1ODU2YmE5MDA3MTI2MTA4NThkNzg3ZjkwMjViNWU5MjA2NmFhY2I4ZjVlZmRhYTAyYjRjM2VjMwrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAmLb5eZcNl9MMecTFv2HbolikaKKqpM9F7+pLzMQR5K3KEhIg9Jljkv4Ok0lsYfKatEangLbIJAzS0XybuIc3bH4SjQIKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5OQtGALUkYgYAQioKJgokCAESIE9LeDi9rtt6fRgGIvGyfkwIrd5QYAARxwpphVcfyBRNEB4=",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
          createdEventBlob:
            "CgMyLjESowkKRQD3PjPdLjOadIDMsGSZ7tgd1486GbeyBFjdSKRfOml6acoSEiAusXIJZhMThYbuCQJ/srq+Cdk3gCA7vSorAA7x5XasnxINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk51LTAtCRiBgBCKgomCiQIARIgsjv7A6mjPPfjFVYwXC2v/EL0WyxW7rJ4hD4BW6/nZ6EQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
          contractId:
            "00dc8fd88a93dbdc9201f99c628d065d6a587b64643bbb77604848a26d8dcc4ef7ca1212208bfe41ae3b591e07f3ea518064fcf5fc536984601f4270e5b2dfbd59c76b9e1b",
          createdEventBlob:
            "CgMyLjES1QQKRQDcj9iKk9vckgH5nGKNBl1qWHtkZDu7d2BISKJtjcxO98oSEiCL/kGuO1keB/PqUYBk/PX8U2mEYB9CcOWy371Zx2ueGxINd29ybWhvbGUtY29yZRp4CkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GhxHdWFyZGlhbkdvdmVybmFuY2VSZXBsYXlOb2RlIuQBauEBCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQpICkZCRG50dDo1MWZjNzgyNDdmOGI0NWI5MTkwNGY5NTFhY2NjYmNhMTZjN2VkYjBjYTY3ZDEwNDE2MGQ1ZDE4NjUwZjM5YWE2ChwKGnIYChJEaWdlc3ROaWJibGVQcmVmaXgSAkIACgoKCGoGCgQKAmIAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5ObPp+bQkYgYAQioKJgokCAESIFYDtFuxDE2EkXXmROAOpMjnjiMJX6kd7414Rwk1jfe5EB4=",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
        {
          templateId:
            "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Deposit:DepositPreapproval",
          contractId:
            "00a4169f1a3af6f874e1ccfc2f0aad80a6c4ba23567cf82b4cc103343fbac99b9eca1212205f29c2f6044b431514a265f1f61d64f7ab8f6b99e1f58d74b8bf6134abe645e3",
          createdEventBlob:
            "CgMyLjES4wUKRQCkFp8aOvb4dOHM/C8KrYCmxLojVnz4K0zBAzQ/usmbnsoSEiBfKcL2BEtDFRSiZfH2HWT3q49rmeH1jXS4v2E0q+ZF4xIDbnR0Gm4KQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSB0RlcG9zaXQaEkRlcG9zaXRQcmVhcHByb3ZhbCKrAmqoAgpdCls6WVNka1VzZXItczYtMDVlOGIxMDc6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CsYBCsMBasABCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQpRCk9CTXdvcm1ob2xlLW50dDo5YWQ0M2IwMGY0YWZlN2E1MWFmNDNiZDM2MWQwMjM1ZTk4ZGZmZDdkNTM3ZTQ2YjVjOTRmMzZmMDM4YmZhMmU2KllTZGtVc2VyLXM2LTA1ZThiMTA3OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OTJnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OTkY4kS1JGIGAEIqCiYKJAgBEiDdDqZ9+89ralWJ26At0KXHe0FKVbUZBPZtEkC4rk1akhAe",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
        {
          templateId:
            "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
          createdEventBlob:
            "CgMyLjES0wMKRQCYtvl5lw2X0wx5xMW/YduiWKRooqqkz0Xv6kvMxBHkrcoSEiD0mWOS/g6TSWxh8pq0RqeAtsgkDNLRfJu4hzdsfhKNAhINdG9rZW4tY2lwMDA1NhpsCkAxMGIxNjEyMTUxYjQxN2IxNzgzMjM2OGNkMWQ5YmM5OWUwZGJhNTJjN2NhODQyYjY3MWY0NGIyZDYyMTY4NjJjEgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5aInntCRiBgBCKgomCiQIARIgo75lcGbTBQp828srcrL5cB80M9eQ4iklTAKMi3gyTuQQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
      ],
      synchronizerId:
        "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
      packageIdSelectionPreference: [
        "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93",
      ],
    },
    flowUrl:
      "/v1/flows/mint?manager=ce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7&digest=b879cbb9af0e625c17d91132af048ed0ebfd8b64fafb8dd683e269144b4e9279&recipient=SdkUser-s6-05e8b107%3A%3A12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
    flow: {
      flow: "mint",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00239ff14e7718e43deb7da39a8afcbee55d672b8d49f28cbe1c73f926b50552dfca121220d912f93c8291aeedf3a4f238a3471db3f6bdab1e20055c8aefb3b3c9accdfa39",
          createdEventBlob:
            "CgMyLjES6g0KRQAjn/FOdxjkPet9o5qK/L7lXWcrjUnyjL4cc/kmtQVS38oSEiDZEvk8gpGu7fOk8jijRx2z9r2rHiAFXIrvs7PJrM36ORIDbnR0GmYKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NTFmYzc4MjQ3ZjhiNDViOTE5MDRmOTUxYWNjY2JjYTE2YzdlZGIwY2E2N2QxMDQxNjBkNWQxODY1MGYzOWFhNgpiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAY2U4M2E1NzBkOTQyNzQ1NDM5OTdhYTJmNTk3YWMzZDMzM2Q0OWMzYzEyMDM1YjhmYmEyN2U3ZmI3NGRlN2JmNwoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKUQpPQk13b3JtaG9sZS1udHQ6OWFkNDNiMDBmNGFmZTdhNTFhZjQzYmQzNjFkMDIzNWU5OGRmZmQ3ZDUzN2U0NmI1Yzk0ZjM2ZjAzOGJmYTJlNgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJANzAxNzZkNDU1ODU2YmE5MDA3MTI2MTA4NThkNzg3ZjkwMjViNWU5MjA2NmFhY2I4ZjVlZmRhYTAyYjRjM2VjMwrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAmLb5eZcNl9MMecTFv2HbolikaKKqpM9F7+pLzMQR5K3KEhIg9Jljkv4Ok0lsYfKatEangLbIJAzS0XybuIc3bH4SjQIKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5OQtGALUkYgYAQioKJgokCAESIE9LeDi9rtt6fRgGIvGyfkwIrd5QYAARxwpphVcfyBRNEB4=",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            namespace:
              "ntt:51fc78247f8b45b91904f951acccbca16c7edb0ca67d104160d5d18650f39aa6",
            admin:
              "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            nttCustody:
              "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            reserveCustodian:
              "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            chainId: "75",
            managerId: "0",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "ce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7",
            },
            transceiverEmitterId: "0",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              id: "wormhole-ntt:9ad43b00f4afe7a51af43bd361d0235e98dffd7d537e46b5c94f36f038bfa2e6",
            },
            tokenConfig: "BurnMint",
            tokenDecimals: "8",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "70176d455856ba900712610858d787f9025b5e92066aacb8f5efdaa02b4c3ec3",
            },
            peers: [
              [
                "2",
                {
                  managerAddress: {
                    tag: "NttManagerAddress",
                    value:
                      "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  transceiverAddress: {
                    tag: "EmitterAddress",
                    value:
                      "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  decimals: "18",
                },
              ],
            ],
            factory: {
              tag: "BurnMintFactoryCid",
              value:
                "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
            },
            paused: false,
            configEpoch: "1",
          },
        },
        {
          role: "CoreState",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
          createdEventBlob:
            "CgMyLjESowkKRQD3PjPdLjOadIDMsGSZ7tgd1486GbeyBFjdSKRfOml6acoSEiAusXIJZhMThYbuCQJ/srq+Cdk3gCA7vSorAA7x5XasnxINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk51LTAtCRiBgBCKgomCiQIARIgsjv7A6mjPPfjFVYwXC2v/EL0WyxW7rJ4hD4BW6/nZ6EQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            chainId: "75",
            governanceChainId: "1",
            governanceContract: {
              tag: "EmitterAddress",
              value:
                "0000000000000000000000000000000000000000000000000000000000000004",
            },
            guardianSetIndex: "0",
            guardianSets: [
              [
                "0",
                {
                  members: [
                    {
                      address: {
                        tag: "GuardianAddress",
                        value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                      },
                      publicKey: {
                        tag: "GuardianPublicKey",
                        value:
                          "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                      },
                    },
                  ],
                },
              ],
            ],
            messageFee: "0",
            messageFeeGovernanceTimestampSeconds: null,
            feeInstrument: {
              admin:
                "SdkFeeInstrumentAdmin-s6-4f1df03a::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s6-9b3970be::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "covering GuardianGovernanceReplayNode",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
          contractId:
            "00dc8fd88a93dbdc9201f99c628d065d6a587b64643bbb77604848a26d8dcc4ef7ca1212208bfe41ae3b591e07f3ea518064fcf5fc536984601f4270e5b2dfbd59c76b9e1b",
          createdEventBlob:
            "CgMyLjES1QQKRQDcj9iKk9vckgH5nGKNBl1qWHtkZDu7d2BISKJtjcxO98oSEiCL/kGuO1keB/PqUYBk/PX8U2mEYB9CcOWy371Zx2ueGxINd29ybWhvbGUtY29yZRp4CkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GhxHdWFyZGlhbkdvdmVybmFuY2VSZXBsYXlOb2RlIuQBauEBCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQpICkZCRG50dDo1MWZjNzgyNDdmOGI0NWI5MTkwNGY5NTFhY2NjYmNhMTZjN2VkYjBjYTY3ZDEwNDE2MGQ1ZDE4NjUwZjM5YWE2ChwKGnIYChJEaWdlc3ROaWJibGVQcmVmaXgSAkIACgoKCGoGCgQKAmIAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5ObPp+bQkYgYAQioKJgokCAESIFYDtFuxDE2EkXXmROAOpMjnjiMJX6kd7414Rwk1jfe5EB4=",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            namespace:
              "ntt:51fc78247f8b45b91904f951acccbca16c7edb0ca67d104160d5d18650f39aa6",
            prefix: {
              tag: "DigestNibblePrefix",
              value: "",
            },
            consumed: {
              map: [],
            },
          },
        },
        {
          role: "DepositPreapproval",
          templateId:
            "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Deposit:DepositPreapproval",
          contractId:
            "00a4169f1a3af6f874e1ccfc2f0aad80a6c4ba23567cf82b4cc103343fbac99b9eca1212205f29c2f6044b431514a265f1f61d64f7ab8f6b99e1f58d74b8bf6134abe645e3",
          createdEventBlob:
            "CgMyLjES4wUKRQCkFp8aOvb4dOHM/C8KrYCmxLojVnz4K0zBAzQ/usmbnsoSEiBfKcL2BEtDFRSiZfH2HWT3q49rmeH1jXS4v2E0q+ZF4xIDbnR0Gm4KQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSB0RlcG9zaXQaEkRlcG9zaXRQcmVhcHByb3ZhbCKrAmqoAgpdCls6WVNka1VzZXItczYtMDVlOGIxMDc6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CsYBCsMBasABCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQpRCk9CTXdvcm1ob2xlLW50dDo5YWQ0M2IwMGY0YWZlN2E1MWFmNDNiZDM2MWQwMjM1ZTk4ZGZmZDdkNTM3ZTQ2YjVjOTRmMzZmMDM4YmZhMmU2KllTZGtVc2VyLXM2LTA1ZThiMTA3OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OTJnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OTkY4kS1JGIGAEIqCiYKJAgBEiDdDqZ9+89ralWJ26At0KXHe0FKVbUZBPZtEkC4rk1akhAe",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            owner:
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              id: "wormhole-ntt:9ad43b00f4afe7a51af43bd361d0235e98dffd7d537e46b5c94f36f038bfa2e6",
            },
          },
        },
        {
          role: "committed canonical CoinFactory",
          templateId:
            "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
          createdEventBlob:
            "CgMyLjES0wMKRQCYtvl5lw2X0wx5xMW/YduiWKRooqqkz0Xv6kvMxBHkrcoSEiD0mWOS/g6TSWxh8pq0RqeAtsgkDNLRfJu4hzdsfhKNAhINdG9rZW4tY2lwMDA1NhpsCkAxMGIxNjEyMTUxYjQxN2IxNzgzMjM2OGNkMWQ5YmM5OWUwZGJhNTJjN2NhODQyYjY3MWY0NGIyZDYyMTY4NjJjEgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5aInntCRiBgBCKgomCiQIARIgo75lcGbTBQp828srcrL5cB80M9eQ4iklTAKMi3gyTuQQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          },
        },
      ],
      missing: [],
    },
    transaction: {
      updateId:
        "12206a1b97cb42a7ca166cf45979d9ae3c49328239ded81bae94120c77a2e7aea173",
      commandId:
        "ntt-private-redeem-b879cbb9af0e625c17d91132af048ed0ebfd8b64fafb8dd683e269144b4e9279",
      workflowId: "",
      effectiveAt: "2026-12-08T19:54:23.330720Z",
      events: [
        {
          ExercisedEvent: {
            offset: 402,
            nodeId: 0,
            contractId:
              "00239ff14e7718e43deb7da39a8afcbee55d672b8d49f28cbe1c73f926b50552dfca121220d912f93c8291aeedf3a4f238a3471db3f6bdab1e20055c8aefb3b3c9accdfa39",
            templateId:
              "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Mint",
            choiceArgument: {
              executor:
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              coreStateCid:
                "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
              replayNodeCid:
                "00dc8fd88a93dbdc9201f99c628d065d6a587b64643bbb77604848a26d8dcc4ef7ca1212208bfe41ae3b591e07f3ea518064fcf5fc536984601f4270e5b2dfbd59c76b9e1b",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "010000000001000c4c3d0ae859ed25fbf72a5ebb1ba430e359c00be46da518f3b8865cbe56af35714320691d905d11497521dd9d0abcd6c7b6e571cdef0dc533d451c6c0fdcc07016b18606f000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00066224b57a4f89c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0fce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7009100000000000000000000000000000000000000000000000000066224b57a4f8900000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd6e67d4732ece8a38be914e67d8d514cbdab8412b3643aed534b04fa0fb2420d0004b0000",
              },
              recipient:
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              depositPreapprovalCid:
                "00a4169f1a3af6f874e1ccfc2f0aad80a6c4ba23567cf82b4cc103343fbac99b9eca1212205f29c2f6044b431514a265f1f61d64f7ab8f6b99e1f58d74b8bf6134abe645e3",
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 10,
            exerciseResult: {
              decimals: "8",
              amount: {
                tag: "WireAmountUint64",
                value: "250000000.0000000000",
              },
              sourceToken: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000dd",
              },
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "6e67d4732ece8a38be914e67d8d514cbdab8412b3643aed534b04fa0fb2420d0",
              },
              recipientChain: "75",
              additionalPayload: {
                tag: "HexBytes",
                value: "",
              },
            },
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 402,
            nodeId: 1,
            contractId:
              "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            },
            actingParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 1,
            exerciseResult:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 402,
            nodeId: 2,
            contractId:
              "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "VerifyAndConsumeGuardianGovernanceVAA",
            choiceArgument: {
              encodedVAA: {
                tag: "EncodedVaa",
                value:
                  "010000000001000c4c3d0ae859ed25fbf72a5ebb1ba430e359c00be46da518f3b8865cbe56af35714320691d905d11497521dd9d0abcd6c7b6e571cdef0dc533d451c6c0fdcc07016b18606f000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00066224b57a4f89c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0fce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7009100000000000000000000000000000000000000000000000000066224b57a4f8900000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd6e67d4732ece8a38be914e67d8d514cbdab8412b3643aed534b04fa0fb2420d0004b0000",
              },
              namespace:
                "ntt:51fc78247f8b45b91904f951acccbca16c7edb0ca67d104160d5d18650f39aa6",
              replayNodeCid:
                "00dc8fd88a93dbdc9201f99c628d065d6a587b64643bbb77604848a26d8dcc4ef7ca1212208bfe41ae3b591e07f3ea518064fcf5fc536984601f4270e5b2dfbd59c76b9e1b",
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 6,
            exerciseResult: {
              _1: {
                version: "1",
                guardianSetIndex: "0",
                signatures: [
                  {
                    guardianIndex: "0",
                    r: {
                      tag: "EcdsaSignatureR",
                      value:
                        "0c4c3d0ae859ed25fbf72a5ebb1ba430e359c00be46da518f3b8865cbe56af35",
                    },
                    s: {
                      tag: "EcdsaSignatureS",
                      value:
                        "714320691d905d11497521dd9d0abcd6c7b6e571cdef0dc533d451c6c0fdcc07",
                    },
                    v: "1",
                  },
                ],
                timestamp: "1796759663",
                nonce: "0",
                emitterChain: "2",
                emitterAddress: {
                  tag: "EmitterAddress",
                  value:
                    "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                },
                sequence: {
                  tag: "VaaSequence",
                  value: "00066224b57a4f89",
                },
                consistencyLevel: "200",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0fce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7009100000000000000000000000000000000000000000000000000066224b57a4f8900000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd6e67d4732ece8a38be914e67d8d514cbdab8412b3643aed534b04fa0fb2420d0004b0000",
                },
                body: {
                  tag: "HexBytes",
                  value:
                    "6b18606f000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00066224b57a4f89c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0fce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7009100000000000000000000000000000000000000000000000000066224b57a4f8900000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd6e67d4732ece8a38be914e67d8d514cbdab8412b3643aed534b04fa0fb2420d0004b0000",
                },
                hash: {
                  tag: "VaaDigest",
                  value:
                    "b879cbb9af0e625c17d91132af048ed0ebfd8b64fafb8dd683e269144b4e9279",
                },
              },
              _2: "00a6e90be6ac4de04b1026060e9752e5533aef82d6f3f8de6b91715d08c4723e5fca1212203186786f4c2bdf1bf883d862242fcaa5b7ac90682c056cc09e63c8ba5ffd3799",
            },
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 402,
            nodeId: 4,
            contractId:
              "00dc8fd88a93dbdc9201f99c628d065d6a587b64643bbb77604848a26d8dcc4ef7ca1212208bfe41ae3b591e07f3ea518064fcf5fc536984601f4270e5b2dfbd59c76b9e1b",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
            interfaceId: null,
            choice: "ConsumeGuardianGovernanceDigest",
            choiceArgument: {
              digest: {
                tag: "VaaDigest",
                value:
                  "b879cbb9af0e625c17d91132af048ed0ebfd8b64fafb8dd683e269144b4e9279",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 5,
            exerciseResult:
              "00a6e90be6ac4de04b1026060e9752e5533aef82d6f3f8de6b91715d08c4723e5fca1212203186786f4c2bdf1bf883d862242fcaa5b7ac90682c056cc09e63c8ba5ffd3799",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 402,
            nodeId: 5,
            contractId:
              "00a6e90be6ac4de04b1026060e9752e5533aef82d6f3f8de6b91715d08c4723e5fca1212203186786f4c2bdf1bf883d862242fcaa5b7ac90682c056cc09e63c8ba5ffd3799",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              namespace:
                "ntt:51fc78247f8b45b91904f951acccbca16c7edb0ca67d104160d5d18650f39aa6",
              prefix: {
                tag: "DigestNibblePrefix",
                value: "",
              },
              consumed: {
                map: [
                  [
                    {
                      tag: "DigestNibbleSuffix",
                      value:
                        "b879cbb9af0e625c17d91132af048ed0ebfd8b64fafb8dd683e269144b4e9279",
                    },
                    {},
                  ],
                ],
              },
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            observers: [],
            createdAt: "2026-12-08T19:54:23.330720Z",
            packageName: "wormhole-core",
            representativePackageId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 402,
            nodeId: 8,
            contractId:
              "00a4169f1a3af6f874e1ccfc2f0aad80a6c4ba23567cf82b4cc103343fbac99b9eca1212205f29c2f6044b431514a265f1f61d64f7ab8f6b99e1f58d74b8bf6134abe645e3",
            templateId:
              "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Deposit:DepositPreapproval",
            interfaceId: null,
            choice: "Deposit",
            choiceArgument: {
              amount: "2.5000000000",
              factoryCid:
                "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 10,
            exerciseResult: {},
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 402,
            nodeId: 9,
            contractId:
              "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
            templateId:
              "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "9cc2cbc838ef38dc2c7f34014c9c452bcf71b8e2a4f939235fc0b5d0924b185e:Splice.Api.Token.BurnMintV1:BurnMintFactory",
            choice: "BurnMintFactory_BurnMint",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                id: "wormhole-ntt:9ad43b00f4afe7a51af43bd361d0235e98dffd7d537e46b5c94f36f038bfa2e6",
              },
              inputHoldingCids: [],
              outputs: [
                {
                  owner:
                    "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                  amount: "2.5000000000",
                  context: {
                    values: {},
                  },
                },
              ],
              extraActors: [
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              ],
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 10,
            exerciseResult: {
              outputCids: [
                "00682a471756217b9ccd3db42c86af789d3908827b94a321718513456f87d085f2ca121220f58858876961447a3f8b619f48e39720685ab80a2691da2ae0650ff9db8282ea",
              ],
            },
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 402,
            nodeId: 10,
            contractId:
              "00682a471756217b9ccd3db42c86af789d3908827b94a321718513456f87d085f2ca121220f58858876961447a3f8b619f48e39720685ab80a2691da2ae0650ff9db8282ea",
            templateId:
              "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                id: "wormhole-ntt:9ad43b00f4afe7a51af43bd361d0235e98dffd7d537e46b5c94f36f038bfa2e6",
              },
              owner:
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              amount: "2.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            observers: [],
            createdAt: "2026-12-08T19:54:23.330720Z",
            packageName: "token-cip0056",
            representativePackageId:
              "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c",
            acsDelta: true,
          },
        },
      ],
      offset: 402,
      synchronizerId:
        "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
      traceContext: {
        traceparent: "00-d8ef852d79e90a7c1a434536f04f8f15-714e4dd0149431bc-03",
        tracestate: null,
      },
      recordTime: "2026-12-08T19:54:23.351117Z",
      externalTransactionHash: null,
      paidTrafficCost: 0,
      transactionHash: null,
    },
    vaa: "010000000001000c4c3d0ae859ed25fbf72a5ebb1ba430e359c00be46da518f3b8865cbe56af35714320691d905d11497521dd9d0abcd6c7b6e571cdef0dc533d451c6c0fdcc07016b18606f000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00066224b57a4f89c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0fce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7009100000000000000000000000000000000000000000000000000066224b57a4f8900000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd6e67d4732ece8a38be914e67d8d514cbdab8412b3643aed534b04fa0fb2420d0004b0000",
  },
  release: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00c2374db4bde91c8251367f30da796d870903b9d6071824e9cde8a503e0f24f33ca12122017d0f136c4a20cfb88e27d89a3bf424c4f5b7bd8d34a664e5205b40fd8c697fc",
            choice: "Release",
            choiceArgument: {
              executor:
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              coreStateCid:
                "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
              replayNodeCid:
                "009c583421f5dc802e343cf97e671743aeb1950dce423b47ce03f4b42641bebd69ca1212200699d169afa1082162c75a32a22e124851c168578a87ae3b1abbbb9c9f673097",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "01000000000100d7c138cd075c03cf22bfe738760e0488956ee09202608ae8f583ca32f756f3807dff1f99f971b230618ff68503eefe40c926be511fe391038595e07721c62f0b016b186076000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00066224b5e0c88bc89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0fc37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6009100000000000000000000000000000000000000000000000000066224b5e0c88b00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd6e67d4732ece8a38be914e67d8d514cbdab8412b3643aed534b04fa0fb2420d0004b0000",
              },
              recipient:
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              ledgerCid:
                "0034a20bf60a12bfeeedcd7ff5c67bb27c638262dcda856c0f74a64c267200fa19ca12122065eac9eaf9bd5dc87c71a238bd1bbd7f2f9537ed7ae7a52cf4a6ab02f3d9c1d4",
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "0041306218bc645ba29c7d78b3279f8ccfe54830c4b6c2728c7ff43705bd98f576ca121220344291e37e0ec1e6a93ba483206f429e032422e5a54e89cdc3a636ef89e236a3",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
          },
        },
      ],
      commandId:
        "ntt-private-redeem-6cc5dc14a49528326dec552699d79c0a0138e1baf8948447cf9cf7a3b3bffef1",
      actAs: [
        "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
      ],
      disclosedContracts: [
        {
          templateId:
            "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00c2374db4bde91c8251367f30da796d870903b9d6071824e9cde8a503e0f24f33ca12122017d0f136c4a20cfb88e27d89a3bf424c4f5b7bd8d34a664e5205b40fd8c697fc",
          createdEventBlob:
            "CgMyLjES0wwKRQDCN020vekcglE2fzDaeW2HCQO51gcYJOnN6KUD4PJPM8oSEiAX0PE2xKIM+4jifYmjv0JMT1t72NNKZk5SBbQP2MaX/BIDbnR0GmYKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6YzlhYTVmY2QwNDg0ZjEzMzNlOWZjM2I3ZjdiNjdlY2M0ZGNkMTU0YWYyMTU1MDYxMjMwYTZjYjNiNTBiMTMzNQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKYwphOl9TZGtOdHRDdXN0b2R5LXM2LWM4MTJhNzZkOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQGMzN2M4NDgxMmYyMTc5N2U3NjZhZWUyODMwNzQxOWE2ZTY3NzNjNDZmODk1NDhkOTYzZjI5OTk0OTc3ZmEwZjYKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKDwoNQgtzZGstbG9jay1zNgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkAxOWQ4NGI5MzNmM2ZkOWQwZDQyNDRlYjA1MzkzN2ZiOTQ2ZDkzYTRlM2NlNGU3MTVlNzdmOTA4YTZlMDBiMmEwCtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQCYtvl5lw2X0wx5xMW/YduiWKRooqqkz0Xv6kvMxBHkrcoSEiD0mWOS/g6TSWxh8pq0RqeAtsgkDNLRfJu4hzdsfhKNAgoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OSpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5VcgctSRiBgBCKgomCiQIARIgoFgruR8+Oh4W+zAJOy931RdFeMIKdR0rA18qLIfqokQQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
          createdEventBlob:
            "CgMyLjESowkKRQD3PjPdLjOadIDMsGSZ7tgd1486GbeyBFjdSKRfOml6acoSEiAusXIJZhMThYbuCQJ/srq+Cdk3gCA7vSorAA7x5XasnxINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk51LTAtCRiBgBCKgomCiQIARIgsjv7A6mjPPfjFVYwXC2v/EL0WyxW7rJ4hD4BW6/nZ6EQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
          contractId:
            "009c583421f5dc802e343cf97e671743aeb1950dce423b47ce03f4b42641bebd69ca1212200699d169afa1082162c75a32a22e124851c168578a87ae3b1abbbb9c9f673097",
          createdEventBlob:
            "CgMyLjES1QQKRQCcWDQh9dyALjQ8+X5nF0OusZUNzkI7R84D9LQmQb69acoSEiAGmdFpr6EIIWLHWjKiLhJIUcFoV4qHrjsau7ucn2cwlxINd29ybWhvbGUtY29yZRp4CkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GhxHdWFyZGlhbkdvdmVybmFuY2VSZXBsYXlOb2RlIuQBauEBCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQpICkZCRG50dDpjOWFhNWZjZDA0ODRmMTMzM2U5ZmMzYjdmN2I2N2VjYzRkY2QxNTRhZjIxNTUwNjEyMzBhNmNiM2I1MGIxMzM1ChwKGnIYChJEaWdlc3ROaWJibGVQcmVmaXgSAkIACgoKCGoGCgQKAmIAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5OfOnEbUkYgYAQioKJgokCAESIE50AwjG5yWK5FFfQJC3BxXz6QvhIM+1vwHkqxr0p+bPEB4=",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
        {
          templateId:
            "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "0034a20bf60a12bfeeedcd7ff5c67bb27c638262dcda856c0f74a64c267200fa19ca12122065eac9eaf9bd5dc87c71a238bd1bbd7f2f9537ed7ae7a52cf4a6ab02f3d9c1d4",
          createdEventBlob:
            "CgMyLjES8QUKRQA0ogv2ChK/7u3Nf/XGe7J8Y4Ji3NqFbA90pkwmcgD6GcoSEiBl6snq+b1dyHxxoji9G71/L5U37XrnpSz0pqsC89nB1BIDbnR0GmcKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIpsDapgDCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQGMzN2M4NDgxMmYyMTc5N2U3NjZhZWUyODMwNzQxOWE2ZTY3NzNjNDZmODk1NDhkOTYzZjI5OTk0OTc3ZmEwZjYKEAoOMgwxLjUwMDAwMDAwMDAKTQpLWkkKR0pFAIBFjO1QSwZi1LwOxWs3O/Xk3Cm897pMvglTd3qQF29JyhISIAtfF/4vxEC5ilzrncLPkBeYRFuSXPRbhiG/DBsZ9E+eKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5Oc4K3LUkYgYAQioKJgokCAESIHVb79JCPYhFsUTmTbZ49sJWFiNIfyTpq+gTgvxJjEN1EB4=",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
        {
          templateId:
            "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.Coin:Coin",
          contractId:
            "0080458ced504b0662d4bc0ec56b373bf5e4dc29bcf7ba4cbe0953777a90176f49ca1212200b5f17fe2fc440b98a5ceb9dc2cf901798445b925cf45b8621bf0c1b19f44f9e",
          createdEventBlob:
            "CgMyLjESuAUKRQCARYztUEsGYtS8DsVrNzv15NwpvPe6TL4JU3d6kBdvScoSEiALXxf+L8RAuYpc653Cz5AXmERbklz0W4YhvwwbGfRPnhINdG9rZW4tY2lwMDA1NhpeCkAxMGIxNjEyMTUxYjQxN2IxNzgzMjM2OGNkMWQ5YmM5OWUwZGJhNTJjN2NhODQyYjY3MWY0NGIyZDYyMTY4NjJjEgVUb2tlbhIHQ0lQMDA1NhIEQ29pbhoEQ29pbiKAAmr9AQqDAQqAAWp+CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoPCg1CC3Nkay1sb2NrLXM2CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKEAoOMgwxLjUwMDAwMDAwMDAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5Oc4K3LUkYgYAQioKJgokCAESIFmy1h4UIO+OqGj5DXKhLYFFzmRoNDFePP8KQayWbaXiEB4=",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
        {
          templateId:
            "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
          createdEventBlob:
            "CgMyLjES0wMKRQCYtvl5lw2X0wx5xMW/YduiWKRooqqkz0Xv6kvMxBHkrcoSEiD0mWOS/g6TSWxh8pq0RqeAtsgkDNLRfJu4hzdsfhKNAhINdG9rZW4tY2lwMDA1NhpsCkAxMGIxNjEyMTUxYjQxN2IxNzgzMjM2OGNkMWQ5YmM5OWUwZGJhNTJjN2NhODQyYjY3MWY0NGIyZDYyMTY4NjJjEgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5aInntCRiBgBCKgomCiQIARIgo75lcGbTBQp828srcrL5cB80M9eQ4iklTAKMi3gyTuQQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
        {
          templateId:
            "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "0041306218bc645ba29c7d78b3279f8ccfe54830c4b6c2728c7ff43705bd98f576ca121220344291e37e0ec1e6a93ba483206f429e032422e5a54e89cdc3a636ef89e236a3",
          createdEventBlob:
            "CgMyLjESsQUKRQBBMGIYvGRbopx9eLMnn4zP5UgwxLbCcox/9DcFvZj1dsoSEiA0QpHjfg7B5qk7pIMgb0KeAyQi5aVOic3DpjbvieI2oxINdG9rZW4tY2lwMDA1Nhp1CkAxMGIxNjEyMTUxYjQxN2IxNzgzMjM2OGNkMWQ5YmM5OWUwZGJhNTJjN2NhODQyYjY3MWY0NGIyZDYyMTY4NjJjEgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIugBauUBCl0KWzpZU2RrVXNlci1zNi0wNWU4YjEwNzo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKDwoNQgtzZGstbG9jay1zNipZU2RrVXNlci1zNi0wNWU4YjEwNzo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5Nms/tSRiBgBCKgomCiQIARIg2m+ECluv2KX8ugKkta2r+PQm7n0XXTonfm8FIXnUcugQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
      ],
      synchronizerId:
        "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
      packageIdSelectionPreference: [
        "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93",
      ],
    },
    flowUrl:
      "/v1/flows/release?manager=c37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6&digest=6cc5dc14a49528326dec552699d79c0a0138e1baf8948447cf9cf7a3b3bffef1&recipient=SdkUser-s6-05e8b107%3A%3A12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
    flow: {
      flow: "release",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00c2374db4bde91c8251367f30da796d870903b9d6071824e9cde8a503e0f24f33ca12122017d0f136c4a20cfb88e27d89a3bf424c4f5b7bd8d34a664e5205b40fd8c697fc",
          createdEventBlob:
            "CgMyLjES0wwKRQDCN020vekcglE2fzDaeW2HCQO51gcYJOnN6KUD4PJPM8oSEiAX0PE2xKIM+4jifYmjv0JMT1t72NNKZk5SBbQP2MaX/BIDbnR0GmYKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6YzlhYTVmY2QwNDg0ZjEzMzNlOWZjM2I3ZjdiNjdlY2M0ZGNkMTU0YWYyMTU1MDYxMjMwYTZjYjNiNTBiMTMzNQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKYwphOl9TZGtOdHRDdXN0b2R5LXM2LWM4MTJhNzZkOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQGMzN2M4NDgxMmYyMTc5N2U3NjZhZWUyODMwNzQxOWE2ZTY3NzNjNDZmODk1NDhkOTYzZjI5OTk0OTc3ZmEwZjYKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKDwoNQgtzZGstbG9jay1zNgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkAxOWQ4NGI5MzNmM2ZkOWQwZDQyNDRlYjA1MzkzN2ZiOTQ2ZDkzYTRlM2NlNGU3MTVlNzdmOTA4YTZlMDBiMmEwCtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQCYtvl5lw2X0wx5xMW/YduiWKRooqqkz0Xv6kvMxBHkrcoSEiD0mWOS/g6TSWxh8pq0RqeAtsgkDNLRfJu4hzdsfhKNAgoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OSpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5VcgctSRiBgBCKgomCiQIARIgoFgruR8+Oh4W+zAJOy931RdFeMIKdR0rA18qLIfqokQQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            namespace:
              "ntt:c9aa5fcd0484f1333e9fc3b7f7b67ecc4dcd154af2155061230a6cb3b50b1335",
            admin:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            nttCustody:
              "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            reserveCustodian:
              "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            chainId: "75",
            managerId: "1",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "c37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6",
            },
            transceiverEmitterId: "1",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              id: "sdk-lock-s6",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "19d84b933f3fd9d0d4244eb053937fb946d93a4e3ce4e715e77f908a6e00b2a0",
            },
            peers: [
              [
                "2",
                {
                  managerAddress: {
                    tag: "NttManagerAddress",
                    value:
                      "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  transceiverAddress: {
                    tag: "EmitterAddress",
                    value:
                      "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  decimals: "18",
                },
              ],
            ],
            factory: {
              tag: "TransferFactoryCid",
              value:
                "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
            },
            paused: false,
            configEpoch: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
          createdEventBlob:
            "CgMyLjESowkKRQD3PjPdLjOadIDMsGSZ7tgd1486GbeyBFjdSKRfOml6acoSEiAusXIJZhMThYbuCQJ/srq+Cdk3gCA7vSorAA7x5XasnxINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk51LTAtCRiBgBCKgomCiQIARIgsjv7A6mjPPfjFVYwXC2v/EL0WyxW7rJ4hD4BW6/nZ6EQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            chainId: "75",
            governanceChainId: "1",
            governanceContract: {
              tag: "EmitterAddress",
              value:
                "0000000000000000000000000000000000000000000000000000000000000004",
            },
            guardianSetIndex: "0",
            guardianSets: [
              [
                "0",
                {
                  members: [
                    {
                      address: {
                        tag: "GuardianAddress",
                        value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                      },
                      publicKey: {
                        tag: "GuardianPublicKey",
                        value:
                          "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                      },
                    },
                  ],
                },
              ],
            ],
            messageFee: "0",
            messageFeeGovernanceTimestampSeconds: null,
            feeInstrument: {
              admin:
                "SdkFeeInstrumentAdmin-s6-4f1df03a::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s6-9b3970be::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "covering GuardianGovernanceReplayNode",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
          contractId:
            "009c583421f5dc802e343cf97e671743aeb1950dce423b47ce03f4b42641bebd69ca1212200699d169afa1082162c75a32a22e124851c168578a87ae3b1abbbb9c9f673097",
          createdEventBlob:
            "CgMyLjES1QQKRQCcWDQh9dyALjQ8+X5nF0OusZUNzkI7R84D9LQmQb69acoSEiAGmdFpr6EIIWLHWjKiLhJIUcFoV4qHrjsau7ucn2cwlxINd29ybWhvbGUtY29yZRp4CkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GhxHdWFyZGlhbkdvdmVybmFuY2VSZXBsYXlOb2RlIuQBauEBCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQpICkZCRG50dDpjOWFhNWZjZDA0ODRmMTMzM2U5ZmMzYjdmN2I2N2VjYzRkY2QxNTRhZjIxNTUwNjEyMzBhNmNiM2I1MGIxMzM1ChwKGnIYChJEaWdlc3ROaWJibGVQcmVmaXgSAkIACgoKCGoGCgQKAmIAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5OfOnEbUkYgYAQioKJgokCAESIE50AwjG5yWK5FFfQJC3BxXz6QvhIM+1vwHkqxr0p+bPEB4=",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            namespace:
              "ntt:c9aa5fcd0484f1333e9fc3b7f7b67ecc4dcd154af2155061230a6cb3b50b1335",
            prefix: {
              tag: "DigestNibblePrefix",
              value: "",
            },
            consumed: {
              map: [],
            },
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "0034a20bf60a12bfeeedcd7ff5c67bb27c638262dcda856c0f74a64c267200fa19ca12122065eac9eaf9bd5dc87c71a238bd1bbd7f2f9537ed7ae7a52cf4a6ab02f3d9c1d4",
          createdEventBlob:
            "CgMyLjES8QUKRQA0ogv2ChK/7u3Nf/XGe7J8Y4Ji3NqFbA90pkwmcgD6GcoSEiBl6snq+b1dyHxxoji9G71/L5U37XrnpSz0pqsC89nB1BIDbnR0GmcKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIpsDapgDCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQGMzN2M4NDgxMmYyMTc5N2U3NjZhZWUyODMwNzQxOWE2ZTY3NzNjNDZmODk1NDhkOTYzZjI5OTk0OTc3ZmEwZjYKEAoOMgwxLjUwMDAwMDAwMDAKTQpLWkkKR0pFAIBFjO1QSwZi1LwOxWs3O/Xk3Cm897pMvglTd3qQF29JyhISIAtfF/4vxEC5ilzrncLPkBeYRFuSXPRbhiG/DBsZ9E+eKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5Oc4K3LUkYgYAQioKJgokCAESIHVb79JCPYhFsUTmTbZ49sJWFiNIfyTpq+gTgvxJjEN1EB4=",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            admin:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "c37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6",
            },
            balance: "1.5000000000",
            custodyHoldingCids: [
              "0080458ced504b0662d4bc0ec56b373bf5e4dc29bcf7ba4cbe0953777a90176f49ca1212200b5f17fe2fc440b98a5ceb9dc2cf901798445b925cf45b8621bf0c1b19f44f9e",
            ],
          },
        },
        {
          role: "tracked custody Holding 0",
          templateId:
            "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.Coin:Coin",
          contractId:
            "0080458ced504b0662d4bc0ec56b373bf5e4dc29bcf7ba4cbe0953777a90176f49ca1212200b5f17fe2fc440b98a5ceb9dc2cf901798445b925cf45b8621bf0c1b19f44f9e",
          createdEventBlob:
            "CgMyLjESuAUKRQCARYztUEsGYtS8DsVrNzv15NwpvPe6TL4JU3d6kBdvScoSEiALXxf+L8RAuYpc653Cz5AXmERbklz0W4YhvwwbGfRPnhINdG9rZW4tY2lwMDA1NhpeCkAxMGIxNjEyMTUxYjQxN2IxNzgzMjM2OGNkMWQ5YmM5OWUwZGJhNTJjN2NhODQyYjY3MWY0NGIyZDYyMTY4NjJjEgVUb2tlbhIHQ0lQMDA1NhIEQ29pbhoEQ29pbiKAAmr9AQqDAQqAAWp+CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoPCg1CC3Nkay1sb2NrLXM2CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKEAoOMgwxLjUwMDAwMDAwMDAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5Oc4K3LUkYgYAQioKJgokCAESIFmy1h4UIO+OqGj5DXKhLYFFzmRoNDFePP8KQayWbaXiEB4=",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              id: "sdk-lock-s6",
            },
            owner:
              "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            amount: "1.5000000000",
          },
        },
        {
          role: "committed TransferFactory",
          templateId:
            "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
          createdEventBlob:
            "CgMyLjES0wMKRQCYtvl5lw2X0wx5xMW/YduiWKRooqqkz0Xv6kvMxBHkrcoSEiD0mWOS/g6TSWxh8pq0RqeAtsgkDNLRfJu4hzdsfhKNAhINdG9rZW4tY2lwMDA1NhpsCkAxMGIxNjEyMTUxYjQxN2IxNzgzMjM2OGNkMWQ5YmM5OWUwZGJhNTJjN2NhODQyYjY3MWY0NGIyZDYyMTY4NjJjEgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5aInntCRiBgBCKgomCiQIARIgo75lcGbTBQp828srcrL5cB80M9eQ4iklTAKMi3gyTuQQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          },
        },
        {
          role: "recipient TransferPreapproval",
          templateId:
            "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "0041306218bc645ba29c7d78b3279f8ccfe54830c4b6c2728c7ff43705bd98f576ca121220344291e37e0ec1e6a93ba483206f429e032422e5a54e89cdc3a636ef89e236a3",
          createdEventBlob:
            "CgMyLjESsQUKRQBBMGIYvGRbopx9eLMnn4zP5UgwxLbCcox/9DcFvZj1dsoSEiA0QpHjfg7B5qk7pIMgb0KeAyQi5aVOic3DpjbvieI2oxINdG9rZW4tY2lwMDA1Nhp1CkAxMGIxNjEyMTUxYjQxN2IxNzgzMjM2OGNkMWQ5YmM5OWUwZGJhNTJjN2NhODQyYjY3MWY0NGIyZDYyMTY4NjJjEgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIugBauUBCl0KWzpZU2RrVXNlci1zNi0wNWU4YjEwNzo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKDwoNQgtzZGstbG9jay1zNipZU2RrVXNlci1zNi0wNWU4YjEwNzo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5Nms/tSRiBgBCKgomCiQIARIg2m+ECluv2KX8ugKkta2r+PQm7n0XXTonfm8FIXnUcugQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            owner:
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              id: "sdk-lock-s6",
            },
          },
        },
      ],
      missing: [],
    },
    transaction: {
      updateId:
        "1220e54298e4ef3491349b059760168e40d3cf40657727aba9e80e944a93da5b9598",
      commandId:
        "ntt-private-redeem-6cc5dc14a49528326dec552699d79c0a0138e1baf8948447cf9cf7a3b3bffef1",
      workflowId: "",
      effectiveAt: "2026-12-08T19:54:35.580447Z",
      events: [
        {
          ExercisedEvent: {
            offset: 412,
            nodeId: 0,
            contractId:
              "00c2374db4bde91c8251367f30da796d870903b9d6071824e9cde8a503e0f24f33ca12122017d0f136c4a20cfb88e27d89a3bf424c4f5b7bd8d34a664e5205b40fd8c697fc",
            templateId:
              "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Release",
            choiceArgument: {
              executor:
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              coreStateCid:
                "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
              replayNodeCid:
                "009c583421f5dc802e343cf97e671743aeb1950dce423b47ce03f4b42641bebd69ca1212200699d169afa1082162c75a32a22e124851c168578a87ae3b1abbbb9c9f673097",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "01000000000100d7c138cd075c03cf22bfe738760e0488956ee09202608ae8f583ca32f756f3807dff1f99f971b230618ff68503eefe40c926be511fe391038595e07721c62f0b016b186076000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00066224b5e0c88bc89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0fc37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6009100000000000000000000000000000000000000000000000000066224b5e0c88b00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd6e67d4732ece8a38be914e67d8d514cbdab8412b3643aed534b04fa0fb2420d0004b0000",
              },
              recipient:
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              ledgerCid:
                "0034a20bf60a12bfeeedcd7ff5c67bb27c638262dcda856c0f74a64c267200fa19ca12122065eac9eaf9bd5dc87c71a238bd1bbd7f2f9537ed7ae7a52cf4a6ab02f3d9c1d4",
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "0041306218bc645ba29c7d78b3279f8ccfe54830c4b6c2728c7ff43705bd98f576ca121220344291e37e0ec1e6a93ba483206f429e032422e5a54e89cdc3a636ef89e236a3",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 18,
            exerciseResult: {
              _1: "007bdb65cf93751147979c7002a0a83996b017cba95975732f857e835d19f99d2fca121220622431d2980a07fea1135aba2b38d139de514893f50a78ef98296d5f5a6778c2",
              _2: {
                decimals: "8",
                amount: {
                  tag: "WireAmountUint64",
                  value: "50000000.0000000000",
                },
                sourceToken: {
                  tag: "UniversalAddress",
                  value:
                    "00000000000000000000000000000000000000000000000000000000000000dd",
                },
                recipientAddress: {
                  tag: "UniversalAddress",
                  value:
                    "6e67d4732ece8a38be914e67d8d514cbdab8412b3643aed534b04fa0fb2420d0",
                },
                recipientChain: "75",
                additionalPayload: {
                  tag: "HexBytes",
                  value: "",
                },
              },
            },
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 412,
            nodeId: 2,
            contractId:
              "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            },
            actingParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 2,
            exerciseResult:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 412,
            nodeId: 3,
            contractId:
              "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "VerifyAndConsumeGuardianGovernanceVAA",
            choiceArgument: {
              encodedVAA: {
                tag: "EncodedVaa",
                value:
                  "01000000000100d7c138cd075c03cf22bfe738760e0488956ee09202608ae8f583ca32f756f3807dff1f99f971b230618ff68503eefe40c926be511fe391038595e07721c62f0b016b186076000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00066224b5e0c88bc89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0fc37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6009100000000000000000000000000000000000000000000000000066224b5e0c88b00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd6e67d4732ece8a38be914e67d8d514cbdab8412b3643aed534b04fa0fb2420d0004b0000",
              },
              namespace:
                "ntt:c9aa5fcd0484f1333e9fc3b7f7b67ecc4dcd154af2155061230a6cb3b50b1335",
              replayNodeCid:
                "009c583421f5dc802e343cf97e671743aeb1950dce423b47ce03f4b42641bebd69ca1212200699d169afa1082162c75a32a22e124851c168578a87ae3b1abbbb9c9f673097",
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 7,
            exerciseResult: {
              _1: {
                version: "1",
                guardianSetIndex: "0",
                signatures: [
                  {
                    guardianIndex: "0",
                    r: {
                      tag: "EcdsaSignatureR",
                      value:
                        "d7c138cd075c03cf22bfe738760e0488956ee09202608ae8f583ca32f756f380",
                    },
                    s: {
                      tag: "EcdsaSignatureS",
                      value:
                        "7dff1f99f971b230618ff68503eefe40c926be511fe391038595e07721c62f0b",
                    },
                    v: "1",
                  },
                ],
                timestamp: "1796759670",
                nonce: "0",
                emitterChain: "2",
                emitterAddress: {
                  tag: "EmitterAddress",
                  value:
                    "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                },
                sequence: {
                  tag: "VaaSequence",
                  value: "00066224b5e0c88b",
                },
                consistencyLevel: "200",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0fc37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6009100000000000000000000000000000000000000000000000000066224b5e0c88b00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd6e67d4732ece8a38be914e67d8d514cbdab8412b3643aed534b04fa0fb2420d0004b0000",
                },
                body: {
                  tag: "HexBytes",
                  value:
                    "6b186076000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00066224b5e0c88bc89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0fc37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6009100000000000000000000000000000000000000000000000000066224b5e0c88b00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd6e67d4732ece8a38be914e67d8d514cbdab8412b3643aed534b04fa0fb2420d0004b0000",
                },
                hash: {
                  tag: "VaaDigest",
                  value:
                    "6cc5dc14a49528326dec552699d79c0a0138e1baf8948447cf9cf7a3b3bffef1",
                },
              },
              _2: "0031e23c5309e6c0cc8a0c2c4239539db22ba454f7d81f19b480edec7897c5c8c6ca1212205cab77f28905ac9dfc7d569c1d6d2e106c43ab571d0326a7266bb89d9ce66ec8",
            },
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 412,
            nodeId: 5,
            contractId:
              "009c583421f5dc802e343cf97e671743aeb1950dce423b47ce03f4b42641bebd69ca1212200699d169afa1082162c75a32a22e124851c168578a87ae3b1abbbb9c9f673097",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
            interfaceId: null,
            choice: "ConsumeGuardianGovernanceDigest",
            choiceArgument: {
              digest: {
                tag: "VaaDigest",
                value:
                  "6cc5dc14a49528326dec552699d79c0a0138e1baf8948447cf9cf7a3b3bffef1",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 6,
            exerciseResult:
              "0031e23c5309e6c0cc8a0c2c4239539db22ba454f7d81f19b480edec7897c5c8c6ca1212205cab77f28905ac9dfc7d569c1d6d2e106c43ab571d0326a7266bb89d9ce66ec8",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 412,
            nodeId: 6,
            contractId:
              "0031e23c5309e6c0cc8a0c2c4239539db22ba454f7d81f19b480edec7897c5c8c6ca1212205cab77f28905ac9dfc7d569c1d6d2e106c43ab571d0326a7266bb89d9ce66ec8",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              namespace:
                "ntt:c9aa5fcd0484f1333e9fc3b7f7b67ecc4dcd154af2155061230a6cb3b50b1335",
              prefix: {
                tag: "DigestNibblePrefix",
                value: "",
              },
              consumed: {
                map: [
                  [
                    {
                      tag: "DigestNibbleSuffix",
                      value:
                        "6cc5dc14a49528326dec552699d79c0a0138e1baf8948447cf9cf7a3b3bffef1",
                    },
                    {},
                  ],
                ],
              },
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            observers: [],
            createdAt: "2026-12-08T19:54:35.580447Z",
            packageName: "wormhole-core",
            representativePackageId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 412,
            nodeId: 10,
            contractId:
              "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
            templateId:
              "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "55ba4deb0ad4662c4168b39859738a0e91388d252286480c7331b3f71a517281:Splice.Api.Token.TransferInstructionV1:TransferFactory",
            choice: "TransferFactory_Transfer",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              transfer: {
                sender:
                  "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                receiver:
                  "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                amount: "0.5000000000",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                  id: "sdk-lock-s6",
                },
                requestedAt: "2026-12-08T19:54:35.580447Z",
                executeBefore: "2026-12-09T19:54:35.580447Z",
                inputHoldingCids: [
                  "0080458ced504b0662d4bc0ec56b373bf5e4dc29bcf7ba4cbe0953777a90176f49ca1212200b5f17fe2fc440b98a5ceb9dc2cf901798445b925cf45b8621bf0c1b19f44f9e",
                ],
                meta: {
                  values: {},
                },
              },
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "0041306218bc645ba29c7d78b3279f8ccfe54830c4b6c2728c7ff43705bd98f576ca121220344291e37e0ec1e6a93ba483206f429e032422e5a54e89cdc3a636ef89e236a3",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 15,
            exerciseResult: {
              output: {
                tag: "TransferInstructionResult_Completed",
                value: {
                  receiverHoldingCids: [
                    "007da040d8200e1466c065453cc8bc4df158e298fc8b6e991c719e3ac272a4f249ca121220ada78d2566fba1fa6df3878f5bbeaca5c6f8b884bfd0b96f243b2d085b5959e5",
                  ],
                },
              },
              senderChangeCids: [
                "008adbb339e1f25f6df01154edf59a53cf9f260a17c6cc45f51e2ca68d766be11fca121220f4a405b376b4aa29fb7dc2309dc4115f2b8c9b063c070873765d63d0b4a31d32",
              ],
              meta: {
                values: {},
              },
            },
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 412,
            nodeId: 12,
            contractId:
              "0080458ced504b0662d4bc0ec56b373bf5e4dc29bcf7ba4cbe0953777a90176f49ca1212200b5f17fe2fc440b98a5ceb9dc2cf901798445b925cf45b8621bf0c1b19f44f9e",
            templateId:
              "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.Coin:Coin",
            interfaceId:
              "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
            choice: "Archive",
            choiceArgument: {},
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 12,
            exerciseResult: {},
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 412,
            nodeId: 13,
            contractId:
              "008adbb339e1f25f6df01154edf59a53cf9f260a17c6cc45f51e2ca68d766be11fca121220f4a405b376b4aa29fb7dc2309dc4115f2b8c9b063c070873765d63d0b4a31d32",
            templateId:
              "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                id: "sdk-lock-s6",
              },
              owner:
                "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              amount: "1.0000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            observers: [],
            createdAt: "2026-12-08T19:54:35.580447Z",
            packageName: "token-cip0056",
            representativePackageId:
              "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 412,
            nodeId: 14,
            contractId:
              "0041306218bc645ba29c7d78b3279f8ccfe54830c4b6c2728c7ff43705bd98f576ca121220344291e37e0ec1e6a93ba483206f429e032422e5a54e89cdc3a636ef89e236a3",
            templateId:
              "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.CoinTransfer:TransferPreapproval",
            interfaceId: null,
            choice: "TransferPreapproval_Receive",
            choiceArgument: {
              receiver:
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              amount: "0.5000000000",
              expectedInstrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                id: "sdk-lock-s6",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 15,
            exerciseResult:
              "007da040d8200e1466c065453cc8bc4df158e298fc8b6e991c719e3ac272a4f249ca121220ada78d2566fba1fa6df3878f5bbeaca5c6f8b884bfd0b96f243b2d085b5959e5",
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 412,
            nodeId: 15,
            contractId:
              "007da040d8200e1466c065453cc8bc4df158e298fc8b6e991c719e3ac272a4f249ca121220ada78d2566fba1fa6df3878f5bbeaca5c6f8b884bfd0b96f243b2d085b5959e5",
            templateId:
              "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                id: "sdk-lock-s6",
              },
              owner:
                "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              amount: "0.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            observers: [],
            createdAt: "2026-12-08T19:54:35.580447Z",
            packageName: "token-cip0056",
            representativePackageId:
              "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c",
            acsDelta: true,
          },
        },
        {
          ExercisedEvent: {
            offset: 412,
            nodeId: 17,
            contractId:
              "0034a20bf60a12bfeeedcd7ff5c67bb27c638262dcda856c0f74a64c267200fa19ca12122065eac9eaf9bd5dc87c71a238bd1bbd7f2f9537ed7ae7a52cf4a6ab02f3d9c1d4",
            templateId:
              "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Ledger:LockedLedger",
            interfaceId: null,
            choice: "Debit",
            choiceArgument: {
              amount: "0.5000000000",
              newCustodyHoldingCids: [
                "008adbb339e1f25f6df01154edf59a53cf9f260a17c6cc45f51e2ca68d766be11fca121220f4a405b376b4aa29fb7dc2309dc4115f2b8c9b063c070873765d63d0b4a31d32",
              ],
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            lastDescendantNodeId: 18,
            exerciseResult:
              "007bdb65cf93751147979c7002a0a83996b017cba95975732f857e835d19f99d2fca121220622431d2980a07fea1135aba2b38d139de514893f50a78ef98296d5f5a6778c2",
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 412,
            nodeId: 18,
            contractId:
              "007bdb65cf93751147979c7002a0a83996b017cba95975732f857e835d19f99d2fca121220622431d2980a07fea1135aba2b38d139de514893f50a78ef98296d5f5a6778c2",
            templateId:
              "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Ledger:LockedLedger",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              admin:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "c37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6",
              },
              balance: "1.0000000000",
              custodyHoldingCids: [
                "008adbb339e1f25f6df01154edf59a53cf9f260a17c6cc45f51e2ca68d766be11fca121220f4a405b376b4aa29fb7dc2309dc4115f2b8c9b063c070873765d63d0b4a31d32",
              ],
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            ],
            observers: [],
            createdAt: "2026-12-08T19:54:35.580447Z",
            packageName: "ntt",
            representativePackageId:
              "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93",
            acsDelta: false,
          },
        },
      ],
      offset: 412,
      synchronizerId:
        "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
      traceContext: {
        traceparent: "00-20eee7d34b8feaa0ca7d7cc3a8e66b3c-b8f419c35efa574d-03",
        tracestate: null,
      },
      recordTime: "2026-12-08T19:54:35.605784Z",
      externalTransactionHash: null,
      paidTrafficCost: 0,
      transactionHash: null,
    },
    vaa: "01000000000100d7c138cd075c03cf22bfe738760e0488956ee09202608ae8f583ca32f756f3807dff1f99f971b230618ff68503eefe40c926be511fe391038595e07721c62f0b016b186076000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00066224b5e0c88bc89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0fc37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6009100000000000000000000000000000000000000000000000000066224b5e0c88b00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd6e67d4732ece8a38be914e67d8d514cbdab8412b3643aed534b04fa0fb2420d0004b0000",
  },
  releaseMissingPreapproval: {
    flow: "release",
    disclosures: [
      {
        role: "NttManager",
        templateId:
          "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
        contractId:
          "00c2374db4bde91c8251367f30da796d870903b9d6071824e9cde8a503e0f24f33ca12122017d0f136c4a20cfb88e27d89a3bf424c4f5b7bd8d34a664e5205b40fd8c697fc",
        createdEventBlob:
          "CgMyLjES0wwKRQDCN020vekcglE2fzDaeW2HCQO51gcYJOnN6KUD4PJPM8oSEiAX0PE2xKIM+4jifYmjv0JMT1t72NNKZk5SBbQP2MaX/BIDbnR0GmYKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6YzlhYTVmY2QwNDg0ZjEzMzNlOWZjM2I3ZjdiNjdlY2M0ZGNkMTU0YWYyMTU1MDYxMjMwYTZjYjNiNTBiMTMzNQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKYwphOl9TZGtOdHRDdXN0b2R5LXM2LWM4MTJhNzZkOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQGMzN2M4NDgxMmYyMTc5N2U3NjZhZWUyODMwNzQxOWE2ZTY3NzNjNDZmODk1NDhkOTYzZjI5OTk0OTc3ZmEwZjYKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKDwoNQgtzZGstbG9jay1zNgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkAxOWQ4NGI5MzNmM2ZkOWQwZDQyNDRlYjA1MzkzN2ZiOTQ2ZDkzYTRlM2NlNGU3MTVlNzdmOTA4YTZlMDBiMmEwCtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQCYtvl5lw2X0wx5xMW/YduiWKRooqqkz0Xv6kvMxBHkrcoSEiD0mWOS/g6TSWxh8pq0RqeAtsgkDNLRfJu4hzdsfhKNAgoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OSpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5VcgctSRiBgBCKgomCiQIARIgoFgruR8+Oh4W+zAJOy931RdFeMIKdR0rA18qLIfqokQQHg==",
        synchronizerId:
          "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        createArgument: {
          namespace:
            "ntt:c9aa5fcd0484f1333e9fc3b7f7b67ecc4dcd154af2155061230a6cb3b50b1335",
          admin:
            "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          guardianGovernance:
            "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          nttCustody:
            "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          reserveCustodian:
            "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          chainId: "75",
          managerId: "1",
          managerAddress: {
            tag: "NttManagerAddress",
            value:
              "c37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6",
          },
          transceiverEmitterId: "1",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            id: "sdk-lock-s6",
          },
          tokenConfig: "LockUnlock",
          tokenDecimals: "10",
          tokenAddress: {
            tag: "UniversalAddress",
            value:
              "19d84b933f3fd9d0d4244eb053937fb946d93a4e3ce4e715e77f908a6e00b2a0",
          },
          peers: [
            [
              "2",
              {
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                },
                transceiverAddress: {
                  tag: "EmitterAddress",
                  value:
                    "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                },
                decimals: "18",
              },
            ],
          ],
          factory: {
            tag: "TransferFactoryCid",
            value:
              "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
          },
          paused: false,
          configEpoch: "2",
        },
      },
      {
        role: "CoreState",
        templateId:
          "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
        contractId:
          "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
        createdEventBlob:
          "CgMyLjESowkKRQD3PjPdLjOadIDMsGSZ7tgd1486GbeyBFjdSKRfOml6acoSEiAusXIJZhMThYbuCQJ/srq+Cdk3gCA7vSorAA7x5XasnxINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk51LTAtCRiBgBCKgomCiQIARIgsjv7A6mjPPfjFVYwXC2v/EL0WyxW7rJ4hD4BW6/nZ6EQHg==",
        synchronizerId:
          "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        createArgument: {
          guardianGovernance:
            "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          chainId: "75",
          governanceChainId: "1",
          governanceContract: {
            tag: "EmitterAddress",
            value:
              "0000000000000000000000000000000000000000000000000000000000000004",
          },
          guardianSetIndex: "0",
          guardianSets: [
            [
              "0",
              {
                members: [
                  {
                    address: {
                      tag: "GuardianAddress",
                      value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                    },
                    publicKey: {
                      tag: "GuardianPublicKey",
                      value:
                        "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                    },
                  },
                ],
              },
            ],
          ],
          messageFee: "0",
          messageFeeGovernanceTimestampSeconds: null,
          feeInstrument: {
            admin:
              "SdkFeeInstrumentAdmin-s6-4f1df03a::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            id: "UNUSED",
          },
          feeRecipient:
            "SdkFeeCustody-s6-9b3970be::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          genesisGuardianSetIndex: "0",
        },
      },
      {
        role: "covering GuardianGovernanceReplayNode",
        templateId:
          "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
        contractId:
          "00c5bce3c8031fc2b302210e70e96cb1a6a68ae52694266524b0de5dc6a88ae239ca1212202ba406f547a546eb189fe65d034e33b09e3c6d0f225fb0aeaa99e7e4f67c941c",
        createdEventBlob:
          "CgMyLjESnwYKRQDFvOPIAx/CswIhDnDpbLGmporlJpQmZSSw3l3GqIriOcoSEiArpAb1R6VG6xif5l0DTjOwnjxtDyJfsK6qmefk9nyUHBINd29ybWhvbGUtY29yZRp4CkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GhxHdWFyZGlhbkdvdmVybmFuY2VSZXBsYXlOb2RlIq4DaqsDCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQpICkZCRG50dDpjOWFhNWZjZDA0ODRmMTMzM2U5ZmMzYjdmN2I2N2VjYzRkY2QxNTRhZjIxNTUwNjEyMzBhNmNiM2I1MGIxMzM1ChwKGnIYChJEaWdlc3ROaWJibGVQcmVmaXgSAkIACtMBCtABas0BCsoBCscBYsQBCmAKWnJYChJEaWdlc3ROaWJibGVTdWZmaXgSQkJAMmZkN2RhOWRmNDJkZWQwZjVhYWM2MjBkMzJmMjc3ZmJlMTkzNjQ1ZTE0MzFkM2Y3ODM3NjE3YjJiMGQ0MjdkYRICCgAKYApaclgKEkRpZ2VzdE5pYmJsZVN1ZmZpeBJCQkA2Y2M1ZGMxNGE0OTUyODMyNmRlYzU1MjY5OWQ3OWMwYTAxMzhlMWJhZjg5NDg0NDdjZjljZjdhM2IzYmZmZWYxEgIKACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OTlSAeS2JGIGAEIqCiYKJAgBEiB8QlYoEQcuksHG68qZrqKAdzl/sNR9FKFfekXA8rZpPhAe",
        synchronizerId:
          "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        createArgument: {
          guardianGovernance:
            "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          namespace:
            "ntt:c9aa5fcd0484f1333e9fc3b7f7b67ecc4dcd154af2155061230a6cb3b50b1335",
          prefix: {
            tag: "DigestNibblePrefix",
            value: "",
          },
          consumed: {
            map: [
              [
                {
                  tag: "DigestNibbleSuffix",
                  value:
                    "2fd7da9df42ded0f5aac620d32f277fbe193645e1431d3f7837617b2b0d427da",
                },
                {},
              ],
              [
                {
                  tag: "DigestNibbleSuffix",
                  value:
                    "6cc5dc14a49528326dec552699d79c0a0138e1baf8948447cf9cf7a3b3bffef1",
                },
                {},
              ],
            ],
          },
        },
      },
      {
        role: "LockedLedger",
        templateId:
          "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Ledger:LockedLedger",
        contractId:
          "00bc1e989072695e4b91e83329db10c0b8b01850827e4d6354911388994d06a013ca1212206138331c83b07154e2df311e07e22e8e2dab881447d6d4b602b5b9f3121a10f9",
        createdEventBlob:
          "CgMyLjESqAUKRQC8HpiQcmleS5HoMynbEMC4sBhQgn5NY1SRE4iZTQagE8oSEiBhODMcg7BxVOLfMR4H4i6OLauIFEfW1LYCtbnzEhoQ+RIDbnR0GmcKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyItICas8CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQGMzN2M4NDgxMmYyMTc5N2U3NjZhZWUyODMwNzQxOWE2ZTY3NzNjNDZmODk1NDhkOTYzZjI5OTk0OTc3ZmEwZjYKEAoOMgwwLjAwMDAwMDAwMDAKBAoCWgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5UgHktiRiBgBCKgomCiQIARIgyvwPaMHfzFnBoo9HE7Ju7uOZepmRtgoJtZgogOJnTEEQHg==",
        synchronizerId:
          "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        createArgument: {
          guardianGovernance:
            "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          admin:
            "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          managerAddress: {
            tag: "NttManagerAddress",
            value:
              "c37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6",
          },
          balance: "0.0000000000",
          custodyHoldingCids: [],
        },
      },
      {
        role: "committed TransferFactory",
        templateId:
          "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.CoinFactory:CoinFactory",
        contractId:
          "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
        createdEventBlob:
          "CgMyLjES0wMKRQCYtvl5lw2X0wx5xMW/YduiWKRooqqkz0Xv6kvMxBHkrcoSEiD0mWOS/g6TSWxh8pq0RqeAtsgkDNLRfJu4hzdsfhKNAhINdG9rZW4tY2lwMDA1NhpsCkAxMGIxNjEyMTUxYjQxN2IxNzgzMjM2OGNkMWQ5YmM5OWUwZGJhNTJjN2NhODQyYjY3MWY0NGIyZDYyMTY4NjJjEgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5aInntCRiBgBCKgomCiQIARIgo75lcGbTBQp828srcrL5cB80M9eQ4iklTAKMi3gyTuQQHg==",
        synchronizerId:
          "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        createArgument: {
          admin:
            "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
        },
      },
    ],
    missing: [
      {
        role: "recipient TransferPreapproval",
        reason: "no matching contract visible to the reader parties",
      },
    ],
  },
  mintNotFound: {
    error:
      "disclosure-service: no DepositPreapproval found for recipient SdkOther-s6-2d0cd0f1::12200b7933... and this deployment's instrument",
    requestId: "c8aa0f9e1f5f30f497f8f1e43c5ead30",
  },
  staleRejection: {
    status: 404,
    body: {
      code: "CONTRACT_NOT_FOUND",
      cause:
        "Contract could not be found with id 001a2a37f48d6c93ab51d3a4df8b3bffc1201b806b336936eda0b7e18683e22660ca121220f362ad6c01227cba3d7cf347dfdd6d04f7abd7ba74e5b3f901b0893d56c103fe",
      correlationId: "46418068-d01d-4b57-8ddd-ea7b5b773903",
      traceId: "605947136d304afb55b11c8686bf3b94",
      context: {
        participant: "'sandbox'",
        category: "11",
        tid: "605947136d304afb55b11c8686bf3b94",
        definite_answer: "false",
        commands:
          "{readAs: [], deduplicationPeriod: {duration: 'PT168H'}, submittedAt: '2026-12-08T19:54:59.286289Z', submissionId: '46418068-d01d-4b57-8ddd-ea7b5b773903', actAs: ['SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69'], commandId: 'ntt-private-send-269b8193d774d7de110d4c76273a3c916a4d70594fb882152d8eb2ecd8f5dd5e', userId: 'ntt-sdk-test', workflowId: }",
      },
      resources: [
        [
          "CONTRACT_ID",
          "001a2a37f48d6c93ab51d3a4df8b3bffc1201b806b336936eda0b7e18683e22660ca121220f362ad6c01227cba3d7cf347dfdd6d04f7abd7ba74e5b3f901b0893d56c103fe",
        ],
      ],
      errorCategory: 11,
      grpcCodeValue: 5,
      retryInfo: null,
      definiteAnswer: null,
    },
  },
  mintDuplicateError:
    '{"code":"DUPLICATE_COMMAND","cause":"Command submission already exists.","correlationId":null,"traceId":"a8c142a6696c4e6acf2ddb48bc2ce098","context":{"participant":"sandbox","changeId":"ChangeId(ntt-sdk-test,ntt-private-redeem-b879cbb9af0e625c17d91132af048ed0ebfd8b64fafb8dd683e269144b4e9279,Set(SdkUser-s6-05e8b107::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69))","completion_offset":"402","accepted":"true","psid":"synchronizer-1::12209ecf4883...::37-0","category":"10","tid":"a8c142a6696c4e6acf2ddb48bc2ce098","definite_answer":"true","existingSubmissionId":"Some(624f6593-8c2d-44b7-b74e-a33a2c2e0395)"},"resources":[],"errorCategory":10,"grpcCodeValue":6,"retryInfo":null,"definiteAnswer":null}',
  mintReplayError:
    '{"code":"DAML_FAILURE","cause":"Interpretation error: Error: User failure: UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed (error category 9): digest already consumed","correlationId":"9728e65b-4649-4e80-ae25-612b14762c22","traceId":"b981a45b71d135647e3763c032dbb52e","context":{"participant":"\'sandbox\'","error_id":"UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed","exercise_trace":"    in choice 1c9e2ffa:Wormhole.Core.Replay:GuardianGovernanceReplayNode:ConsumeGuardianGovernanceDigest on contract 00a6e90be6 (#4)\\n    in choice 1c9e2ffa:Wormhole.Core.State:CoreState:VerifyAndConsumeGuardianGovernanceVAA on contract 00f73e33dd (#2)\\n    in choice f9b0beef:Wormhole.Ntt.Manager:NttManager:Mint on contract 00239ff14e (#0)\\n    in exercise command f9b0beef:Wormhole.Ntt.Manager:NttManager:Mint on contract 00239ff14e.\\n","category":"9","tid":"b981a45b71d135647e3763c032dbb52e","definite_answer":"false","commands":"{readAs: [], deduplicationPeriod: {duration: \'PT168H\'}, submittedAt: \'2026-12-08T19:54:29.216858Z\', submissionId: \'9728e65b-4649-4e80-ae25-612b14762c22\', actAs: [\'SdkOther-s6-2d0cd0f1::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69\'], commandId: \'ntt-private-redeem-b879cbb9af0e625c17d91132af048ed0ebfd8b64fafb8dd683e269144b4e9279\', userId: \'ntt-sdk-test\', workflowId: }"},"resources":[],"errorCategory":9,"grpcCodeValue":9,"retryInfo":null,"definiteAnswer":null}',
  releaseReplayError:
    '{"code":"DAML_FAILURE","cause":"Interpretation error: Error: User failure: UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed (error category 9): digest already consumed","correlationId":"edf7fdd2-5cc1-46dd-9f9b-1bf0c0ea1ef1","traceId":"9a9cfab4e70f43d03ff03afa426f986f","context":{"participant":"\'sandbox\'","error_id":"UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed","exercise_trace":"    in choice 1c9e2ffa:Wormhole.Core.Replay:GuardianGovernanceReplayNode:ConsumeGuardianGovernanceDigest on contract 0031e23c53 (#5)\\n    in choice 1c9e2ffa:Wormhole.Core.State:CoreState:VerifyAndConsumeGuardianGovernanceVAA on contract 00f73e33dd (#3)\\n    in choice f9b0beef:Wormhole.Ntt.Manager:NttManager:Release on contract 00c2374db4 (#0)\\n    in exercise command f9b0beef:Wormhole.Ntt.Manager:NttManager:Release on contract 00c2374db4.\\n","category":"9","tid":"9a9cfab4e70f43d03ff03afa426f986f","definite_answer":"false","commands":"{readAs: [], deduplicationPeriod: {duration: \'PT168H\'}, submittedAt: \'2026-12-08T19:54:41.434811Z\', submissionId: \'edf7fdd2-5cc1-46dd-9f9b-1bf0c0ea1ef1\', actAs: [\'SdkOther-s6-2d0cd0f1::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69\'], commandId: \'ntt-private-redeem-6cc5dc14a49528326dec552699d79c0a0138e1baf8948447cf9cf7a3b3bffef1\', userId: \'ntt-sdk-test\', workflowId: }"},"resources":[],"errorCategory":9,"grpcCodeValue":9,"retryInfo":null,"definiteAnswer":null}',
  releaseBelowLedger: {
    vaa: "01000000000100b8b0a9602c6df9418bf571a3c29a73a2da6b5341f4c56164d69a2b818d91ed4e1c0e5f2e6b5b2fb29d717a2fa85c862e18c6c21552f718ee1a59df2aecbfb2de006b186086000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00066224b6e3c26cc89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0fc37c84812f21797e766aee28307419a6e6773c46f89548d963f29994977fa0f6009100000000000000000000000000000000000000000000000000066224b6e3c26c00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000005f5e10000000000000000000000000000000000000000000000000000000000000000dd6e67d4732ece8a38be914e67d8d514cbdab8412b3643aed534b04fa0fb2420d0004b0000",
    replayError:
      '{"code":"DAML_FAILURE","cause":"Interpretation error: Error: User failure: UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed (error category 9): digest already consumed","correlationId":"7df3dbfc-1486-4a93-a8d1-29232b6a39b0","traceId":"c5bf725c37154421cfff94fcba885b90","context":{"participant":"\'sandbox\'","error_id":"UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed","exercise_trace":"    in choice 1c9e2ffa:Wormhole.Core.Replay:GuardianGovernanceReplayNode:ConsumeGuardianGovernanceDigest on contract 00c5bce3c8 (#5)\\n    in choice 1c9e2ffa:Wormhole.Core.State:CoreState:VerifyAndConsumeGuardianGovernanceVAA on contract 00f73e33dd (#3)\\n    in choice f9b0beef:Wormhole.Ntt.Manager:NttManager:Release on contract 00c2374db4 (#0)\\n    in exercise command f9b0beef:Wormhole.Ntt.Manager:NttManager:Release on contract 00c2374db4.\\n","category":"9","tid":"c5bf725c37154421cfff94fcba885b90","definite_answer":"false","commands":"{readAs: [], deduplicationPeriod: {duration: \'PT168H\'}, submittedAt: \'2026-12-08T19:54:52.930965Z\', submissionId: \'7df3dbfc-1486-4a93-a8d1-29232b6a39b0\', actAs: [\'SdkOther-s6-2d0cd0f1::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69\'], commandId: \'ntt-private-redeem-2fd7da9df42ded0f5aac620d32f277fbe193645e1431d3f7837617b2b0d427da\', userId: \'ntt-sdk-test\', workflowId: }"},"resources":[],"errorCategory":9,"grpcCodeValue":9,"retryInfo":null,"definiteAnswer":null}',
  },
  executed: {
    vaa: "01000000000100ed1e20ccaefab8bfe6b04735c16e577aa3d0631bfcf2f607f27e91dc596a81d7516f49392ecce1075fbad6de9c62bf772eaea680378f181313c714498b19a0f1016b186099000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00066224b7f95b5ac89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0fce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7009100000000000000000000000000000000000000000000000000066224b7f95b5a00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000005f5e10000000000000000000000000000000000000000000000000000000000000000dd6e67d4732ece8a38be914e67d8d514cbdab8412b3643aed534b04fa0fb2420d0004b0000",
    before: {
      flowUrl:
        "/v1/flows/set-peer?manager=ce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7&digest=2b660fd891a0e080f3b2bb7be165461308a58935d25cfb3c121b907eb484fb1e",
      flow: {
        flow: "set-peer",
        disclosures: [
          {
            role: "NttManager",
            templateId:
              "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00239ff14e7718e43deb7da39a8afcbee55d672b8d49f28cbe1c73f926b50552dfca121220d912f93c8291aeedf3a4f238a3471db3f6bdab1e20055c8aefb3b3c9accdfa39",
            createdEventBlob:
              "CgMyLjES6g0KRQAjn/FOdxjkPet9o5qK/L7lXWcrjUnyjL4cc/kmtQVS38oSEiDZEvk8gpGu7fOk8jijRx2z9r2rHiAFXIrvs7PJrM36ORIDbnR0GmYKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NTFmYzc4MjQ3ZjhiNDViOTE5MDRmOTUxYWNjY2JjYTE2YzdlZGIwY2E2N2QxMDQxNjBkNWQxODY1MGYzOWFhNgpiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAY2U4M2E1NzBkOTQyNzQ1NDM5OTdhYTJmNTk3YWMzZDMzM2Q0OWMzYzEyMDM1YjhmYmEyN2U3ZmI3NGRlN2JmNwoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKUQpPQk13b3JtaG9sZS1udHQ6OWFkNDNiMDBmNGFmZTdhNTFhZjQzYmQzNjFkMDIzNWU5OGRmZmQ3ZDUzN2U0NmI1Yzk0ZjM2ZjAzOGJmYTJlNgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJANzAxNzZkNDU1ODU2YmE5MDA3MTI2MTA4NThkNzg3ZjkwMjViNWU5MjA2NmFhY2I4ZjVlZmRhYTAyYjRjM2VjMwrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAmLb5eZcNl9MMecTFv2HbolikaKKqpM9F7+pLzMQR5K3KEhIg9Jljkv4Ok0lsYfKatEangLbIJAzS0XybuIc3bH4SjQIKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5OQtGALUkYgYAQioKJgokCAESIE9LeDi9rtt6fRgGIvGyfkwIrd5QYAARxwpphVcfyBRNEB4=",
            synchronizerId:
              "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
            createArgument: {
              namespace:
                "ntt:51fc78247f8b45b91904f951acccbca16c7edb0ca67d104160d5d18650f39aa6",
              admin:
                "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              nttCustody:
                "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              reserveCustodian:
                "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              chainId: "75",
              managerId: "0",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "ce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7",
              },
              transceiverEmitterId: "0",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                id: "wormhole-ntt:9ad43b00f4afe7a51af43bd361d0235e98dffd7d537e46b5c94f36f038bfa2e6",
              },
              tokenConfig: "BurnMint",
              tokenDecimals: "8",
              tokenAddress: {
                tag: "UniversalAddress",
                value:
                  "70176d455856ba900712610858d787f9025b5e92066aacb8f5efdaa02b4c3ec3",
              },
              peers: [
                [
                  "2",
                  {
                    managerAddress: {
                      tag: "NttManagerAddress",
                      value:
                        "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                    },
                    transceiverAddress: {
                      tag: "EmitterAddress",
                      value:
                        "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                    },
                    decimals: "18",
                  },
                ],
              ],
              factory: {
                tag: "BurnMintFactoryCid",
                value:
                  "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
              },
              paused: false,
              configEpoch: "1",
            },
          },
          {
            role: "CoreState",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            contractId:
              "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
            createdEventBlob:
              "CgMyLjESowkKRQD3PjPdLjOadIDMsGSZ7tgd1486GbeyBFjdSKRfOml6acoSEiAusXIJZhMThYbuCQJ/srq+Cdk3gCA7vSorAA7x5XasnxINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk51LTAtCRiBgBCKgomCiQIARIgsjv7A6mjPPfjFVYwXC2v/EL0WyxW7rJ4hD4BW6/nZ6EQHg==",
            synchronizerId:
              "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              chainId: "75",
              governanceChainId: "1",
              governanceContract: {
                tag: "EmitterAddress",
                value:
                  "0000000000000000000000000000000000000000000000000000000000000004",
              },
              guardianSetIndex: "0",
              guardianSets: [
                [
                  "0",
                  {
                    members: [
                      {
                        address: {
                          tag: "GuardianAddress",
                          value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                        },
                        publicKey: {
                          tag: "GuardianPublicKey",
                          value:
                            "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                        },
                      },
                    ],
                  },
                ],
              ],
              messageFee: "0",
              messageFeeGovernanceTimestampSeconds: null,
              feeInstrument: {
                admin:
                  "SdkFeeInstrumentAdmin-s6-4f1df03a::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                id: "UNUSED",
              },
              feeRecipient:
                "SdkFeeCustody-s6-9b3970be::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              genesisGuardianSetIndex: "0",
            },
          },
          {
            role: "transceiver Emitter",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
            contractId:
              "00b200b31b729f07ccd17aeb8becacc60b2b396eca0751f435519155a0387189b8ca121220f90535192ef553e655b1be3b7c53d1b8a0a8f7f8cf5027d43a3f9130e4d87ee5",
            createdEventBlob:
              "CgMyLjESngUKRQCyALMbcp8HzNF664vsrMYLKzluygdR9DVRkVWgOHGJuMoSEiD5BTUZLvVT5lWxvjt8U9G4oKj3+M9QJ9Q6P5Ew5Nh+5RINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAM2Q1ZDhmOTMxMjljNTE5NTMyZjBiMmNjNmRmNTQ2Y2FhODUzNTFlNmNiNDg5YWQxNmIwZDZkMGViMmE2YWM4ZAoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OTkaQdW1JGIGAEIqCiYKJAgBEiDxkuIanGZ5edcnZsJEc7d+aR62MPEEZeaNDAeeDnP0dBAe",
            synchronizerId:
              "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              owner:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              emitterId: "0",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "3d5d8f93129c519532f0b2cc6df546caa85351e6cb489ad16b0d6d0eb2a6ac8d",
              },
              sequence: "3",
            },
          },
          {
            role: "covering GuardianGovernanceReplayNode",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
            contractId:
              "00a6e90be6ac4de04b1026060e9752e5533aef82d6f3f8de6b91715d08c4723e5fca1212203186786f4c2bdf1bf883d862242fcaa5b7ac90682c056cc09e63c8ba5ffd3799",
            createdEventBlob:
              "CgMyLjEStwUKRQCm6QvmrE3gSxAmBg6XUuVTOu+C1vP43muRcV0IxHI+X8oSEiAxhnhvTCvfG/iD2GIkL8qlt6yQaCwFbMCeY8i6X/03mRINd29ybWhvbGUtY29yZRp4CkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GhxHdWFyZGlhbkdvdmVybmFuY2VSZXBsYXlOb2RlIsYCasMCCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQpICkZCRG50dDo1MWZjNzgyNDdmOGI0NWI5MTkwNGY5NTFhY2NjYmNhMTZjN2VkYjBjYTY3ZDEwNDE2MGQ1ZDE4NjUwZjM5YWE2ChwKGnIYChJEaWdlc3ROaWJibGVQcmVmaXgSAkIACmwKampoCmYKZGJiCmAKWnJYChJEaWdlc3ROaWJibGVTdWZmaXgSQkJAYjg3OWNiYjlhZjBlNjI1YzE3ZDkxMTMyYWYwNDhlZDBlYmZkOGI2NGZhZmI4ZGQ2ODNlMjY5MTQ0YjRlOTI3ORICCgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5oMV6tSRiBgBCKgomCiQIARIgEZeoLXpb3Wk2VhzE1pImNpn/ANMZERJMrpHMkTQYdJMQHg==",
            synchronizerId:
              "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              namespace:
                "ntt:51fc78247f8b45b91904f951acccbca16c7edb0ca67d104160d5d18650f39aa6",
              prefix: {
                tag: "DigestNibblePrefix",
                value: "",
              },
              consumed: {
                map: [
                  [
                    {
                      tag: "DigestNibbleSuffix",
                      value:
                        "b879cbb9af0e625c17d91132af048ed0ebfd8b64fafb8dd683e269144b4e9279",
                    },
                    {},
                  ],
                ],
              },
            },
          },
        ],
        missing: [],
      },
    },
    after: {
      flowUrl:
        "/v1/flows/set-peer?manager=ce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7&digest=2b660fd891a0e080f3b2bb7be165461308a58935d25cfb3c121b907eb484fb1e",
      flow: {
        flow: "set-peer",
        disclosures: [
          {
            role: "NttManager",
            templateId:
              "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00239ff14e7718e43deb7da39a8afcbee55d672b8d49f28cbe1c73f926b50552dfca121220d912f93c8291aeedf3a4f238a3471db3f6bdab1e20055c8aefb3b3c9accdfa39",
            createdEventBlob:
              "CgMyLjES6g0KRQAjn/FOdxjkPet9o5qK/L7lXWcrjUnyjL4cc/kmtQVS38oSEiDZEvk8gpGu7fOk8jijRx2z9r2rHiAFXIrvs7PJrM36ORIDbnR0GmYKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NTFmYzc4MjQ3ZjhiNDViOTE5MDRmOTUxYWNjY2JjYTE2YzdlZGIwY2E2N2QxMDQxNjBkNWQxODY1MGYzOWFhNgpiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAY2U4M2E1NzBkOTQyNzQ1NDM5OTdhYTJmNTk3YWMzZDMzM2Q0OWMzYzEyMDM1YjhmYmEyN2U3ZmI3NGRlN2JmNwoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKUQpPQk13b3JtaG9sZS1udHQ6OWFkNDNiMDBmNGFmZTdhNTFhZjQzYmQzNjFkMDIzNWU5OGRmZmQ3ZDUzN2U0NmI1Yzk0ZjM2ZjAzOGJmYTJlNgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJANzAxNzZkNDU1ODU2YmE5MDA3MTI2MTA4NThkNzg3ZjkwMjViNWU5MjA2NmFhY2I4ZjVlZmRhYTAyYjRjM2VjMwrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAmLb5eZcNl9MMecTFv2HbolikaKKqpM9F7+pLzMQR5K3KEhIg9Jljkv4Ok0lsYfKatEangLbIJAzS0XybuIc3bH4SjQIKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5OQtGALUkYgYAQioKJgokCAESIE9LeDi9rtt6fRgGIvGyfkwIrd5QYAARxwpphVcfyBRNEB4=",
            synchronizerId:
              "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
            createArgument: {
              namespace:
                "ntt:51fc78247f8b45b91904f951acccbca16c7edb0ca67d104160d5d18650f39aa6",
              admin:
                "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              nttCustody:
                "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              reserveCustodian:
                "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              chainId: "75",
              managerId: "0",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "ce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7",
              },
              transceiverEmitterId: "0",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                id: "wormhole-ntt:9ad43b00f4afe7a51af43bd361d0235e98dffd7d537e46b5c94f36f038bfa2e6",
              },
              tokenConfig: "BurnMint",
              tokenDecimals: "8",
              tokenAddress: {
                tag: "UniversalAddress",
                value:
                  "70176d455856ba900712610858d787f9025b5e92066aacb8f5efdaa02b4c3ec3",
              },
              peers: [
                [
                  "2",
                  {
                    managerAddress: {
                      tag: "NttManagerAddress",
                      value:
                        "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                    },
                    transceiverAddress: {
                      tag: "EmitterAddress",
                      value:
                        "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                    },
                    decimals: "18",
                  },
                ],
              ],
              factory: {
                tag: "BurnMintFactoryCid",
                value:
                  "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
              },
              paused: false,
              configEpoch: "1",
            },
          },
          {
            role: "CoreState",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            contractId:
              "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
            createdEventBlob:
              "CgMyLjESowkKRQD3PjPdLjOadIDMsGSZ7tgd1486GbeyBFjdSKRfOml6acoSEiAusXIJZhMThYbuCQJ/srq+Cdk3gCA7vSorAA7x5XasnxINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk51LTAtCRiBgBCKgomCiQIARIgsjv7A6mjPPfjFVYwXC2v/EL0WyxW7rJ4hD4BW6/nZ6EQHg==",
            synchronizerId:
              "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              chainId: "75",
              governanceChainId: "1",
              governanceContract: {
                tag: "EmitterAddress",
                value:
                  "0000000000000000000000000000000000000000000000000000000000000004",
              },
              guardianSetIndex: "0",
              guardianSets: [
                [
                  "0",
                  {
                    members: [
                      {
                        address: {
                          tag: "GuardianAddress",
                          value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                        },
                        publicKey: {
                          tag: "GuardianPublicKey",
                          value:
                            "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                        },
                      },
                    ],
                  },
                ],
              ],
              messageFee: "0",
              messageFeeGovernanceTimestampSeconds: null,
              feeInstrument: {
                admin:
                  "SdkFeeInstrumentAdmin-s6-4f1df03a::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                id: "UNUSED",
              },
              feeRecipient:
                "SdkFeeCustody-s6-9b3970be::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              genesisGuardianSetIndex: "0",
            },
          },
          {
            role: "transceiver Emitter",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
            contractId:
              "00b200b31b729f07ccd17aeb8becacc60b2b396eca0751f435519155a0387189b8ca121220f90535192ef553e655b1be3b7c53d1b8a0a8f7f8cf5027d43a3f9130e4d87ee5",
            createdEventBlob:
              "CgMyLjESngUKRQCyALMbcp8HzNF664vsrMYLKzluygdR9DVRkVWgOHGJuMoSEiD5BTUZLvVT5lWxvjt8U9G4oKj3+M9QJ9Q6P5Ew5Nh+5RINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAM2Q1ZDhmOTMxMjljNTE5NTMyZjBiMmNjNmRmNTQ2Y2FhODUzNTFlNmNiNDg5YWQxNmIwZDZkMGViMmE2YWM4ZAoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OTkaQdW1JGIGAEIqCiYKJAgBEiDxkuIanGZ5edcnZsJEc7d+aR62MPEEZeaNDAeeDnP0dBAe",
            synchronizerId:
              "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              owner:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              emitterId: "0",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "3d5d8f93129c519532f0b2cc6df546caa85351e6cb489ad16b0d6d0eb2a6ac8d",
              },
              sequence: "3",
            },
          },
          {
            role: "covering GuardianGovernanceReplayNode",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
            contractId:
              "00dae30fd654059b4a8682974b645c854578fe1b3adda73e3c52c887d7efac6211ca121220e45b1173ac74ca596f4546c61517af02a1751355c3d5f415d3f40414c055f493",
            createdEventBlob:
              "CgMyLjESnwYKRQDa4w/WVAWbSoaCl0tkXIVFeP4bOt2nPjxSyIfX76xiEcoSEiDkWxFzrHTKWW9FRsYVF68CoXUTVcPV9BXT9AQUwFX0kxINd29ybWhvbGUtY29yZRp4CkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GhxHdWFyZGlhbkdvdmVybmFuY2VSZXBsYXlOb2RlIq4DaqsDCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQpICkZCRG50dDo1MWZjNzgyNDdmOGI0NWI5MTkwNGY5NTFhY2NjYmNhMTZjN2VkYjBjYTY3ZDEwNDE2MGQ1ZDE4NjUwZjM5YWE2ChwKGnIYChJEaWdlc3ROaWJibGVQcmVmaXgSAkIACtMBCtABas0BCsoBCscBYsQBCmAKWnJYChJEaWdlc3ROaWJibGVTdWZmaXgSQkJAMmI2NjBmZDg5MWEwZTA4MGYzYjJiYjdiZTE2NTQ2MTMwOGE1ODkzNWQyNWNmYjNjMTIxYjkwN2ViNDg0ZmIxZRICCgAKYApaclgKEkRpZ2VzdE5pYmJsZVN1ZmZpeBJCQkBiODc5Y2JiOWFmMGU2MjVjMTdkOTExMzJhZjA0OGVkMGViZmQ4YjY0ZmFmYjhkZDY4M2UyNjkxNDRiNGU5Mjc5EgIKACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OTnOtfm3JGIGAEIqCiYKJAgBEiCo7UIwJlaWsRSCEdU6wUvHc23qBaZFhcGKvnaHJeJzkxAe",
            synchronizerId:
              "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              namespace:
                "ntt:51fc78247f8b45b91904f951acccbca16c7edb0ca67d104160d5d18650f39aa6",
              prefix: {
                tag: "DigestNibblePrefix",
                value: "",
              },
              consumed: {
                map: [
                  [
                    {
                      tag: "DigestNibbleSuffix",
                      value:
                        "2b660fd891a0e080f3b2bb7be165461308a58935d25cfb3c121b907eb484fb1e",
                    },
                    {},
                  ],
                  [
                    {
                      tag: "DigestNibbleSuffix",
                      value:
                        "b879cbb9af0e625c17d91132af048ed0ebfd8b64fafb8dd683e269144b4e9279",
                    },
                    {},
                  ],
                ],
              },
            },
          },
        ],
        missing: [],
      },
    },
  },
  pause: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00239ff14e7718e43deb7da39a8afcbee55d672b8d49f28cbe1c73f926b50552dfca121220d912f93c8291aeedf3a4f238a3471db3f6bdab1e20055c8aefb3b3c9accdfa39",
            choice: "SetPaused",
            choiceArgument: {
              newPaused: true,
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-f7fdd250d458ef1f61d61cc232a92a7728202447f50c9c480a1fa02137f8bae7",
      actAs: [
        "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
      ],
      disclosedContracts: [],
      synchronizerId:
        "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
      packageIdSelectionPreference: [
        "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 360,
              nodeId: 1,
              contractId:
                "00239ff14e7718e43deb7da39a8afcbee55d672b8d49f28cbe1c73f926b50552dfca121220d912f93c8291aeedf3a4f238a3471db3f6bdab1e20055c8aefb3b3c9accdfa39",
              templateId:
                "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:51fc78247f8b45b91904f951acccbca16c7edb0ca67d104160d5d18650f39aa6",
                admin:
                  "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                guardianGovernance:
                  "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                nttCustody:
                  "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                reserveCustodian:
                  "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                chainId: "75",
                managerId: "0",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "ce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7",
                },
                transceiverEmitterId: "0",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                  id: "wormhole-ntt:9ad43b00f4afe7a51af43bd361d0235e98dffd7d537e46b5c94f36f038bfa2e6",
                },
                tokenConfig: "BurnMint",
                tokenDecimals: "8",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "70176d455856ba900712610858d787f9025b5e92066aacb8f5efdaa02b4c3ec3",
                },
                peers: [
                  [
                    "2",
                    {
                      managerAddress: {
                        tag: "NttManagerAddress",
                        value:
                          "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      transceiverAddress: {
                        tag: "EmitterAddress",
                        value:
                          "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      decimals: "18",
                    },
                  ],
                ],
                factory: {
                  tag: "BurnMintFactoryCid",
                  value:
                    "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
                },
                paused: false,
                configEpoch: "1",
              },
              createdEventBlob:
                "CgMyLjES6g0KRQAjn/FOdxjkPet9o5qK/L7lXWcrjUnyjL4cc/kmtQVS38oSEiDZEvk8gpGu7fOk8jijRx2z9r2rHiAFXIrvs7PJrM36ORIDbnR0GmYKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NTFmYzc4MjQ3ZjhiNDViOTE5MDRmOTUxYWNjY2JjYTE2YzdlZGIwY2E2N2QxMDQxNjBkNWQxODY1MGYzOWFhNgpiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAY2U4M2E1NzBkOTQyNzQ1NDM5OTdhYTJmNTk3YWMzZDMzM2Q0OWMzYzEyMDM1YjhmYmEyN2U3ZmI3NGRlN2JmNwoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKUQpPQk13b3JtaG9sZS1udHQ6OWFkNDNiMDBmNGFmZTdhNTFhZjQzYmQzNjFkMDIzNWU5OGRmZmQ3ZDUzN2U0NmI1Yzk0ZjM2ZjAzOGJmYTJlNgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJANzAxNzZkNDU1ODU2YmE5MDA3MTI2MTA4NThkNzg3ZjkwMjViNWU5MjA2NmFhY2I4ZjVlZmRhYTAyYjRjM2VjMwrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAmLb5eZcNl9MMecTFv2HbolikaKKqpM9F7+pLzMQR5K3KEhIg9Jljkv4Ok0lsYfKatEangLbIJAzS0XybuIc3bH4SjQIKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5OQtGALUkYgYAQioKJgokCAESIE9LeDi9rtt6fRgGIvGyfkwIrd5QYAARxwpphVcfyBRNEB4=",
              interfaceViews: [],
              witnessParties: [
                "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              ],
              signatories: [
                "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              ],
              observers: [],
              createdAt: "2026-12-08T19:54:15.302667Z",
              packageName: "ntt",
              representativePackageId:
                "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI4gMSBNbxqGU=",
      },
    ],
  },
  unpause: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "0008e71e338706a2ac2b4cca3e47e73db36caaac527d02a6da12f0e0fc090f617cca121220ae8e5194baa297b159942fcf0bc2ec76ce7d8070a0f7e9d8ded956d4418fd37a",
            choice: "SetPaused",
            choiceArgument: {
              newPaused: false,
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-2cfc319c71a448fd03fd78f1bec28b80a1c002a965e205a018740079a8ac7f5b",
      actAs: [
        "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
      ],
      disclosedContracts: [],
      synchronizerId:
        "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
      packageIdSelectionPreference: [
        "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 430,
              nodeId: 1,
              contractId:
                "0008e71e338706a2ac2b4cca3e47e73db36caaac527d02a6da12f0e0fc090f617cca121220ae8e5194baa297b159942fcf0bc2ec76ce7d8070a0f7e9d8ded956d4418fd37a",
              templateId:
                "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:51fc78247f8b45b91904f951acccbca16c7edb0ca67d104160d5d18650f39aa6",
                admin:
                  "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                guardianGovernance:
                  "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                nttCustody:
                  "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                reserveCustodian:
                  "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                chainId: "75",
                managerId: "0",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "ce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7",
                },
                transceiverEmitterId: "0",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                  id: "wormhole-ntt:9ad43b00f4afe7a51af43bd361d0235e98dffd7d537e46b5c94f36f038bfa2e6",
                },
                tokenConfig: "BurnMint",
                tokenDecimals: "8",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "70176d455856ba900712610858d787f9025b5e92066aacb8f5efdaa02b4c3ec3",
                },
                peers: [
                  [
                    "2",
                    {
                      managerAddress: {
                        tag: "NttManagerAddress",
                        value:
                          "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      transceiverAddress: {
                        tag: "EmitterAddress",
                        value:
                          "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      decimals: "18",
                    },
                  ],
                ],
                factory: {
                  tag: "BurnMintFactoryCid",
                  value:
                    "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
                },
                paused: true,
                configEpoch: "2",
              },
              createdEventBlob:
                "CgMyLjES6g0KRQAI5x4zhwairCtMyj5H5z2zbKqsUn0CptoS8OD8CQ9hfMoSEiCujlGUuqKXsVmUL88Lwux2zn2AcKD36dje2VbUQY/TehIDbnR0GmYKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NTFmYzc4MjQ3ZjhiNDViOTE5MDRmOTUxYWNjY2JjYTE2YzdlZGIwY2E2N2QxMDQxNjBkNWQxODY1MGYzOWFhNgpiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAY2U4M2E1NzBkOTQyNzQ1NDM5OTdhYTJmNTk3YWMzZDMzM2Q0OWMzYzEyMDM1YjhmYmEyN2U3ZmI3NGRlN2JmNwoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKUQpPQk13b3JtaG9sZS1udHQ6OWFkNDNiMDBmNGFmZTdhNTFhZjQzYmQzNjFkMDIzNWU5OGRmZmQ3ZDUzN2U0NmI1Yzk0ZjM2ZjAzOGJmYTJlNgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJANzAxNzZkNDU1ODU2YmE5MDA3MTI2MTA4NThkNzg3ZjkwMjViNWU5MjA2NmFhY2I4ZjVlZmRhYTAyYjRjM2VjMwrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAmLb5eZcNl9MMecTFv2HbolikaKKqpM9F7+pLzMQR5K3KEhIg9Jljkv4Ok0lsYfKatEangLbIJAzS0XybuIc3bH4SjQIKBAoCEAEKBAoCGAQqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5OXtpU7gkYgYAQioKJgokCAESILIHAYBqxh77O1k0yGfI+JamBbTvVTfCnLrI2iCe+4usEB4=",
              interfaceViews: [],
              witnessParties: [
                "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              ],
              signatories: [
                "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              ],
              observers: [],
              createdAt: "2026-12-08T19:55:11.082875Z",
              packageName: "ntt",
              representativePackageId:
                "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIoAUSBBOcTG0=",
      },
    ],
    managers: {
      managers: [
        {
          managerAddress:
            "ce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7",
          contractId:
            "00239ff14e7718e43deb7da39a8afcbee55d672b8d49f28cbe1c73f926b50552dfca121220d912f93c8291aeedf3a4f238a3471db3f6bdab1e20055c8aefb3b3c9accdfa39",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            id: "wormhole-ntt:9ad43b00f4afe7a51af43bd361d0235e98dffd7d537e46b5c94f36f038bfa2e6",
          },
          reserveCustodian:
            "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
      ],
    },
  },
  setPeerFull: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "009bd0e28130611b59591367f3134745d1a5efd1d5f72953417f3ce25a9d946463ca121220ff56e6cc0694efa592354826e8d352faee01703d5a1d8a31dd26f0efe758e577",
            choice: "SetPeer",
            choiceArgument: {
              chainId: "21",
              peer: {
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a",
                },
                transceiverAddress: {
                  tag: "EmitterAddress",
                  value:
                    "5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b",
                },
                decimals: "9",
              },
              transceiverEmitterCid:
                "00b200b31b729f07ccd17aeb8becacc60b2b396eca0751f435519155a0387189b8ca121220f90535192ef553e655b1be3b7c53d1b8a0a8f7f8cf5027d43a3f9130e4d87ee5",
              coreStateCid:
                "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
              consistencyLevel: "0",
              payer:
                "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              feeAllocation: null,
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-4de705d873ec09deac1c59abc5dd85c2412d862b746abbede11138bf9e6aa91a",
      actAs: [
        "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
      ],
      disclosedContracts: [
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
          contractId:
            "00b200b31b729f07ccd17aeb8becacc60b2b396eca0751f435519155a0387189b8ca121220f90535192ef553e655b1be3b7c53d1b8a0a8f7f8cf5027d43a3f9130e4d87ee5",
          createdEventBlob:
            "CgMyLjESngUKRQCyALMbcp8HzNF664vsrMYLKzluygdR9DVRkVWgOHGJuMoSEiD5BTUZLvVT5lWxvjt8U9G4oKj3+M9QJ9Q6P5Ew5Nh+5RINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAM2Q1ZDhmOTMxMjljNTE5NTMyZjBiMmNjNmRmNTQ2Y2FhODUzNTFlNmNiNDg5YWQxNmIwZDZkMGViMmE2YWM4ZAoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OTkaQdW1JGIGAEIqCiYKJAgBEiDxkuIanGZ5edcnZsJEc7d+aR62MPEEZeaNDAeeDnP0dBAe",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
          createdEventBlob:
            "CgMyLjESowkKRQD3PjPdLjOadIDMsGSZ7tgd1486GbeyBFjdSKRfOml6acoSEiAusXIJZhMThYbuCQJ/srq+Cdk3gCA7vSorAA7x5XasnxINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk51LTAtCRiBgBCKgomCiQIARIgsjv7A6mjPPfjFVYwXC2v/EL0WyxW7rJ4hD4BW6/nZ6EQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
      ],
      synchronizerId:
        "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
      packageIdSelectionPreference: [
        "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 434,
              nodeId: 1,
              contractId:
                "009bd0e28130611b59591367f3134745d1a5efd1d5f72953417f3ce25a9d946463ca121220ff56e6cc0694efa592354826e8d352faee01703d5a1d8a31dd26f0efe758e577",
              templateId:
                "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:51fc78247f8b45b91904f951acccbca16c7edb0ca67d104160d5d18650f39aa6",
                admin:
                  "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                guardianGovernance:
                  "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                nttCustody:
                  "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                reserveCustodian:
                  "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                chainId: "75",
                managerId: "0",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "ce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7",
                },
                transceiverEmitterId: "0",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                  id: "wormhole-ntt:9ad43b00f4afe7a51af43bd361d0235e98dffd7d537e46b5c94f36f038bfa2e6",
                },
                tokenConfig: "BurnMint",
                tokenDecimals: "8",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "70176d455856ba900712610858d787f9025b5e92066aacb8f5efdaa02b4c3ec3",
                },
                peers: [
                  [
                    "2",
                    {
                      managerAddress: {
                        tag: "NttManagerAddress",
                        value:
                          "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      transceiverAddress: {
                        tag: "EmitterAddress",
                        value:
                          "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      decimals: "18",
                    },
                  ],
                ],
                factory: {
                  tag: "BurnMintFactoryCid",
                  value:
                    "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
                },
                paused: false,
                configEpoch: "3",
              },
              createdEventBlob:
                "CgMyLjES6g0KRQCb0OKBMGEbWVkTZ/MTR0XRpe/R1fcpU0F/POJanZRkY8oSEiD/VubMBpTvpZI1SCbo01L67gFwPVodijHdJvDv51jldxIDbnR0GmYKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NTFmYzc4MjQ3ZjhiNDViOTE5MDRmOTUxYWNjY2JjYTE2YzdlZGIwY2E2N2QxMDQxNjBkNWQxODY1MGYzOWFhNgpiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAY2U4M2E1NzBkOTQyNzQ1NDM5OTdhYTJmNTk3YWMzZDMzM2Q0OWMzYzEyMDM1YjhmYmEyN2U3ZmI3NGRlN2JmNwoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKUQpPQk13b3JtaG9sZS1udHQ6OWFkNDNiMDBmNGFmZTdhNTFhZjQzYmQzNjFkMDIzNWU5OGRmZmQ3ZDUzN2U0NmI1Yzk0ZjM2ZjAzOGJmYTJlNgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJANzAxNzZkNDU1ODU2YmE5MDA3MTI2MTA4NThkNzg3ZjkwMjViNWU5MjA2NmFhY2I4ZjVlZmRhYTAyYjRjM2VjMwrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAmLb5eZcNl9MMecTFv2HbolikaKKqpM9F7+pLzMQR5K3KEhIg9Jljkv4Ok0lsYfKatEangLbIJAzS0XybuIc3bH4SjQIKBAoCEAAKBAoCGAYqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5OXHWrLgkYgYAQioKJgokCAESIL/okzynaR51K5AH+dSnANodL+3zyen1HFx31cgC97lhEB4=",
              interfaceViews: [],
              witnessParties: [
                "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              ],
              signatories: [
                "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              ],
              observers: [],
              createdAt: "2026-12-08T19:55:16.943473Z",
              packageName: "ntt",
              representativePackageId:
                "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIowUSBCtfeuE=",
      },
    ],
    flowUrl:
      "/v1/flows/transfer?manager=ce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7&omit-preapproval=true",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "009bd0e28130611b59591367f3134745d1a5efd1d5f72953417f3ce25a9d946463ca121220ff56e6cc0694efa592354826e8d352faee01703d5a1d8a31dd26f0efe758e577",
          createdEventBlob:
            "CgMyLjES6g0KRQCb0OKBMGEbWVkTZ/MTR0XRpe/R1fcpU0F/POJanZRkY8oSEiD/VubMBpTvpZI1SCbo01L67gFwPVodijHdJvDv51jldxIDbnR0GmYKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NTFmYzc4MjQ3ZjhiNDViOTE5MDRmOTUxYWNjY2JjYTE2YzdlZGIwY2E2N2QxMDQxNjBkNWQxODY1MGYzOWFhNgpiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAY2U4M2E1NzBkOTQyNzQ1NDM5OTdhYTJmNTk3YWMzZDMzM2Q0OWMzYzEyMDM1YjhmYmEyN2U3ZmI3NGRlN2JmNwoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKUQpPQk13b3JtaG9sZS1udHQ6OWFkNDNiMDBmNGFmZTdhNTFhZjQzYmQzNjFkMDIzNWU5OGRmZmQ3ZDUzN2U0NmI1Yzk0ZjM2ZjAzOGJmYTJlNgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJANzAxNzZkNDU1ODU2YmE5MDA3MTI2MTA4NThkNzg3ZjkwMjViNWU5MjA2NmFhY2I4ZjVlZmRhYTAyYjRjM2VjMwrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAmLb5eZcNl9MMecTFv2HbolikaKKqpM9F7+pLzMQR5K3KEhIg9Jljkv4Ok0lsYfKatEangLbIJAzS0XybuIc3bH4SjQIKBAoCEAAKBAoCGAYqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5OXHWrLgkYgYAQioKJgokCAESIL/okzynaR51K5AH+dSnANodL+3zyen1HFx31cgC97lhEB4=",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            namespace:
              "ntt:51fc78247f8b45b91904f951acccbca16c7edb0ca67d104160d5d18650f39aa6",
            admin:
              "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            nttCustody:
              "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            reserveCustodian:
              "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            chainId: "75",
            managerId: "0",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "ce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7",
            },
            transceiverEmitterId: "0",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              id: "wormhole-ntt:9ad43b00f4afe7a51af43bd361d0235e98dffd7d537e46b5c94f36f038bfa2e6",
            },
            tokenConfig: "BurnMint",
            tokenDecimals: "8",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "70176d455856ba900712610858d787f9025b5e92066aacb8f5efdaa02b4c3ec3",
            },
            peers: [
              [
                "2",
                {
                  managerAddress: {
                    tag: "NttManagerAddress",
                    value:
                      "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  transceiverAddress: {
                    tag: "EmitterAddress",
                    value:
                      "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  decimals: "18",
                },
              ],
            ],
            factory: {
              tag: "BurnMintFactoryCid",
              value:
                "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
            },
            paused: false,
            configEpoch: "3",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
          contractId:
            "00b200b31b729f07ccd17aeb8becacc60b2b396eca0751f435519155a0387189b8ca121220f90535192ef553e655b1be3b7c53d1b8a0a8f7f8cf5027d43a3f9130e4d87ee5",
          createdEventBlob:
            "CgMyLjESngUKRQCyALMbcp8HzNF664vsrMYLKzluygdR9DVRkVWgOHGJuMoSEiD5BTUZLvVT5lWxvjt8U9G4oKj3+M9QJ9Q6P5Ew5Nh+5RINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAM2Q1ZDhmOTMxMjljNTE5NTMyZjBiMmNjNmRmNTQ2Y2FhODUzNTFlNmNiNDg5YWQxNmIwZDZkMGViMmE2YWM4ZAoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OTkaQdW1JGIGAEIqCiYKJAgBEiDxkuIanGZ5edcnZsJEc7d+aR62MPEEZeaNDAeeDnP0dBAe",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            owner:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            emitterId: "0",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "3d5d8f93129c519532f0b2cc6df546caa85351e6cb489ad16b0d6d0eb2a6ac8d",
            },
            sequence: "3",
          },
        },
        {
          role: "CoreState",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
          createdEventBlob:
            "CgMyLjESowkKRQD3PjPdLjOadIDMsGSZ7tgd1486GbeyBFjdSKRfOml6acoSEiAusXIJZhMThYbuCQJ/srq+Cdk3gCA7vSorAA7x5XasnxINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk51LTAtCRiBgBCKgomCiQIARIgsjv7A6mjPPfjFVYwXC2v/EL0WyxW7rJ4hD4BW6/nZ6EQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            chainId: "75",
            governanceChainId: "1",
            governanceContract: {
              tag: "EmitterAddress",
              value:
                "0000000000000000000000000000000000000000000000000000000000000004",
            },
            guardianSetIndex: "0",
            guardianSets: [
              [
                "0",
                {
                  members: [
                    {
                      address: {
                        tag: "GuardianAddress",
                        value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                      },
                      publicKey: {
                        tag: "GuardianPublicKey",
                        value:
                          "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                      },
                    },
                  ],
                },
              ],
            ],
            messageFee: "0",
            messageFeeGovernanceTimestampSeconds: null,
            feeInstrument: {
              admin:
                "SdkFeeInstrumentAdmin-s6-4f1df03a::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s6-9b3970be::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "committed canonical CoinFactory",
          templateId:
            "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
          createdEventBlob:
            "CgMyLjES0wMKRQCYtvl5lw2X0wx5xMW/YduiWKRooqqkz0Xv6kvMxBHkrcoSEiD0mWOS/g6TSWxh8pq0RqeAtsgkDNLRfJu4hzdsfhKNAhINdG9rZW4tY2lwMDA1NhpsCkAxMGIxNjEyMTUxYjQxN2IxNzgzMjM2OGNkMWQ5YmM5OWUwZGJhNTJjN2NhODQyYjY3MWY0NGIyZDYyMTY4NjJjEgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5aInntCRiBgBCKgomCiQIARIgo75lcGbTBQp828srcrL5cB80M9eQ4iklTAKMi3gyTuQQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "ce83a570d94274543997aa2f597ac3d333d49c3c12035b8fba27e7fb74de7bf7",
          contractId:
            "009bd0e28130611b59591367f3134745d1a5efd1d5f72953417f3ce25a9d946463ca121220ff56e6cc0694efa592354826e8d352faee01703d5a1d8a31dd26f0efe758e577",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            id: "wormhole-ntt:9ad43b00f4afe7a51af43bd361d0235e98dffd7d537e46b5c94f36f038bfa2e6",
          },
          reserveCustodian:
            "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s6-40b5f04b::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
      ],
    },
  },
  setOwner: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "0090cc437b30a32196531004af1211ba61a906341ac8ad0c28debf24dd6a50d2c7ca12122073bed3fccfbeeb648aff56548a3307377df50972f9a43b4d0a26d4a5597618fe",
            choice: "ProposeAdminTransfer",
            choiceArgument: {
              newAdmin:
                "SdkOther-s6-2d0cd0f1::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            },
          },
        },
      ],
      commandId:
        "ntt-admin-propose-f4e747fc6720cfdae96fb643770e3175e72caf1c4cbc659686f88217dc36eaf4",
      actAs: [
        "SdkOwnedAdmin-s6-fb9a0f58::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
      ],
      disclosedContracts: [],
      synchronizerId:
        "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
      packageIdSelectionPreference: [
        "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 387,
              nodeId: 1,
              contractId:
                "0090cc437b30a32196531004af1211ba61a906341ac8ad0c28debf24dd6a50d2c7ca12122073bed3fccfbeeb648aff56548a3307377df50972f9a43b4d0a26d4a5597618fe",
              templateId:
                "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:1d1e03bfe5246f0cc9589cd07abf01602e9d3ad0a2142caff6f795128171063d",
                admin:
                  "SdkOwnedAdmin-s6-fb9a0f58::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                guardianGovernance:
                  "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                nttCustody:
                  "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                reserveCustodian:
                  "SdkOwnedAdmin-s6-fb9a0f58::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                chainId: "75",
                managerId: "2",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "e76be572c564bc100782520799c5556127743a47dbe2575787b2b8cad96f90ee",
                },
                transceiverEmitterId: "2",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                  id: "sdk-owned-s6",
                },
                tokenConfig: "LockUnlock",
                tokenDecimals: "10",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "8d3085656f365090f8ef2b8859a25bb4600049a5f55be41e703904e6df05e3db",
                },
                peers: [
                  [
                    "2",
                    {
                      managerAddress: {
                        tag: "NttManagerAddress",
                        value:
                          "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      transceiverAddress: {
                        tag: "EmitterAddress",
                        value:
                          "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      decimals: "18",
                    },
                  ],
                ],
                factory: {
                  tag: "TransferFactoryCid",
                  value:
                    "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
                },
                paused: false,
                configEpoch: "1",
              },
              createdEventBlob:
                "CgMyLjESrQ0KRQCQzEN7MKMhllMQBK8SEbphqQY0GsitDCjevyTdalDSx8oSEiBzvtP8z77rZIr/VlSKMwc3ffUJcvmkO00KJtSlWXYY/hIDbnR0GmYKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIilglqkwkKSApGQkRudHQ6MWQxZTAzYmZlNTI0NmYwY2M5NTg5Y2QwN2FiZjAxNjAyZTlkM2FkMGEyMTQyY2FmZjZmNzk1MTI4MTcxMDYzZApjCmE6X1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQpjCmE6X1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmMKYTpfU2RrT3duZWRBZG1pbi1zNi1mYjlhMGY1ODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkBlNzZiZTU3MmM1NjRiYzEwMDc4MjUyMDc5OWM1NTU2MTI3NzQzYTQ3ZGJlMjU3NTc4N2IyYjhjYWQ5NmY5MGVlCgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5ChAKDkIMc2RrLW93bmVkLXM2ChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQDhkMzA4NTY1NmYzNjUwOTBmOGVmMmI4ODU5YTI1YmI0NjAwMDQ5YTVmNTViZTQxZTcwMzkwNGU2ZGYwNWUzZGIK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFAJi2+XmXDZfTDHnExb9h26JYpGiiqqTPRe/qS8zEEeStyhISIPSZY5L+DpNJbGHymrRGp4C2yCQM0tF8m7iHN2x+Eo0CCgQKAhAACgQKAhgCKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5Kl9TZGtOdHRDdXN0b2R5LXM2LWM4MTJhNzZkOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OSpfU2RrT3duZWRBZG1pbi1zNi1mYjlhMGY1ODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5c9M0tSRiBgBCKgomCiQIARIgoDicJqwGYZXIWKKvQMBExqIYeIanu6MPCF5mODm6HBMQHg==",
              interfaceViews: [],
              witnessParties: [
                "SdkOwnedAdmin-s6-fb9a0f58::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              ],
              signatories: [
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
                "SdkOwnedAdmin-s6-fb9a0f58::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              ],
              observers: [],
              createdAt: "2026-12-08T19:54:18.746739Z",
              packageName: "ntt",
              representativePackageId:
                "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIrgQSBAhNT+w=",
      },
    ],
    flowUrl:
      "/v1/flows/transfer?manager=e76be572c564bc100782520799c5556127743a47dbe2575787b2b8cad96f90ee&omit-preapproval=true",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "0090cc437b30a32196531004af1211ba61a906341ac8ad0c28debf24dd6a50d2c7ca12122073bed3fccfbeeb648aff56548a3307377df50972f9a43b4d0a26d4a5597618fe",
          createdEventBlob:
            "CgMyLjESrQ0KRQCQzEN7MKMhllMQBK8SEbphqQY0GsitDCjevyTdalDSx8oSEiBzvtP8z77rZIr/VlSKMwc3ffUJcvmkO00KJtSlWXYY/hIDbnR0GmYKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIilglqkwkKSApGQkRudHQ6MWQxZTAzYmZlNTI0NmYwY2M5NTg5Y2QwN2FiZjAxNjAyZTlkM2FkMGEyMTQyY2FmZjZmNzk1MTI4MTcxMDYzZApjCmE6X1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQpjCmE6X1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmMKYTpfU2RrT3duZWRBZG1pbi1zNi1mYjlhMGY1ODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkBlNzZiZTU3MmM1NjRiYzEwMDc4MjUyMDc5OWM1NTU2MTI3NzQzYTQ3ZGJlMjU3NTc4N2IyYjhjYWQ5NmY5MGVlCgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5ChAKDkIMc2RrLW93bmVkLXM2ChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQDhkMzA4NTY1NmYzNjUwOTBmOGVmMmI4ODU5YTI1YmI0NjAwMDQ5YTVmNTViZTQxZTcwMzkwNGU2ZGYwNWUzZGIK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFAJi2+XmXDZfTDHnExb9h26JYpGiiqqTPRe/qS8zEEeStyhISIPSZY5L+DpNJbGHymrRGp4C2yCQM0tF8m7iHN2x+Eo0CCgQKAhAACgQKAhgCKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5Kl9TZGtOdHRDdXN0b2R5LXM2LWM4MTJhNzZkOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OSpfU2RrT3duZWRBZG1pbi1zNi1mYjlhMGY1ODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5c9M0tSRiBgBCKgomCiQIARIgoDicJqwGYZXIWKKvQMBExqIYeIanu6MPCF5mODm6HBMQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            namespace:
              "ntt:1d1e03bfe5246f0cc9589cd07abf01602e9d3ad0a2142caff6f795128171063d",
            admin:
              "SdkOwnedAdmin-s6-fb9a0f58::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            nttCustody:
              "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            reserveCustodian:
              "SdkOwnedAdmin-s6-fb9a0f58::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            chainId: "75",
            managerId: "2",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "e76be572c564bc100782520799c5556127743a47dbe2575787b2b8cad96f90ee",
            },
            transceiverEmitterId: "2",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              id: "sdk-owned-s6",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "8d3085656f365090f8ef2b8859a25bb4600049a5f55be41e703904e6df05e3db",
            },
            peers: [
              [
                "2",
                {
                  managerAddress: {
                    tag: "NttManagerAddress",
                    value:
                      "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  transceiverAddress: {
                    tag: "EmitterAddress",
                    value:
                      "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  decimals: "18",
                },
              ],
            ],
            factory: {
              tag: "TransferFactoryCid",
              value:
                "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
            },
            paused: false,
            configEpoch: "1",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
          contractId:
            "007d52cb6c755d7119536eceb552c3e7a39152e3de9f6615e9d7ccd8d35418fb96ca1212201890024f597e3fd20f3ccbaaf16673dc762aa8d7ddd47322f5612a938019bb26",
          createdEventBlob:
            "CgMyLjESngUKRQB9UstsdV1xGVNuzrVSw+ejkVLj3p9mFenXzNjTVBj7lsoSEiAYkAJPWX4/0g88y6rxZnPcdiqo193UcyL1YSqTgBm7JhINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYBApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJANzM0YmJhYTliZTk5MmYxYzg0MGM0OTQ3ZDYwYWFmYjI4MjkwOTdjZTBjZjUyNGY2ZTdmM2NlZDc5YzU5YmY4YwoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OTlz0zS1JGIGAEIqCiYKJAgBEiDZTwOauF4selEEQtbuf2SXRkj4mGMkywTxSWFtLm932BAe",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            owner:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            emitterId: "2",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "734bbaa9be992f1c840c4947d60aafb2829097ce0cf524f6e7f3ced79c59bf8c",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
          createdEventBlob:
            "CgMyLjESowkKRQD3PjPdLjOadIDMsGSZ7tgd1486GbeyBFjdSKRfOml6acoSEiAusXIJZhMThYbuCQJ/srq+Cdk3gCA7vSorAA7x5XasnxINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk51LTAtCRiBgBCKgomCiQIARIgsjv7A6mjPPfjFVYwXC2v/EL0WyxW7rJ4hD4BW6/nZ6EQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            chainId: "75",
            governanceChainId: "1",
            governanceContract: {
              tag: "EmitterAddress",
              value:
                "0000000000000000000000000000000000000000000000000000000000000004",
            },
            guardianSetIndex: "0",
            guardianSets: [
              [
                "0",
                {
                  members: [
                    {
                      address: {
                        tag: "GuardianAddress",
                        value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                      },
                      publicKey: {
                        tag: "GuardianPublicKey",
                        value:
                          "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                      },
                    },
                  ],
                },
              ],
            ],
            messageFee: "0",
            messageFeeGovernanceTimestampSeconds: null,
            feeInstrument: {
              admin:
                "SdkFeeInstrumentAdmin-s6-4f1df03a::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s6-9b3970be::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "0073969345e86184386b48a690945c1ab628fec0c3a608b31f53da2e1033f32863ca121220d3f4c78150012231875c995a11b4ab3426a18bf1e7cd201a74b6b383702abdc4",
          createdEventBlob:
            "CgMyLjESgQYKRQBzlpNF6GGEOGtIppCUXBq2KP7Aw6YIsx9T2i4QM/MoY8oSEiDT9MeBUAEiMYdcmVoRtKs0JqGL8efNIBp0trODcCq9xBIDbnR0GmcKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsoCascCCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQpjCmE6X1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5ClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkBlNzZiZTU3MmM1NjRiYzEwMDc4MjUyMDc5OWM1NTU2MTI3NzQzYTQ3ZGJlMjU3NTc4N2IyYjhjYWQ5NmY5MGVlChAKDjIMMC4wMDAwMDAwMDAwCgQKAloAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5Ml9TZGtPd25lZEFkbWluLXM2LWZiOWEwZjU4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OTny9C61JGIGAEIqCiYKJAgBEiBko8zvFtuSvyPafEtiv6CeCNg5X+N5ORVoqGl2r/KdLhAe",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            admin:
              "SdkOwnedAdmin-s6-fb9a0f58::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "e76be572c564bc100782520799c5556127743a47dbe2575787b2b8cad96f90ee",
            },
            balance: "0.0000000000",
            custodyHoldingCids: [],
          },
        },
        {
          role: "committed TransferFactory",
          templateId:
            "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
          createdEventBlob:
            "CgMyLjES0wMKRQCYtvl5lw2X0wx5xMW/YduiWKRooqqkz0Xv6kvMxBHkrcoSEiD0mWOS/g6TSWxh8pq0RqeAtsgkDNLRfJu4hzdsfhKNAhINdG9rZW4tY2lwMDA1NhpsCkAxMGIxNjEyMTUxYjQxN2IxNzgzMjM2OGNkMWQ5YmM5OWUwZGJhNTJjN2NhODQyYjY3MWY0NGIyZDYyMTY4NjJjEgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5aInntCRiBgBCKgomCiQIARIgo75lcGbTBQp828srcrL5cB80M9eQ4iklTAKMi3gyTuQQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "e76be572c564bc100782520799c5556127743a47dbe2575787b2b8cad96f90ee",
          contractId:
            "0090cc437b30a32196531004af1211ba61a906341ac8ad0c28debf24dd6a50d2c7ca12122073bed3fccfbeeb648aff56548a3307377df50972f9a43b4d0a26d4a5597618fe",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            id: "sdk-owned-s6",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s6-fb9a0f58::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s6-fb9a0f58::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
      ],
    },
  },
  accept: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00cb3e59a0728166bee1471545ab504f0da3c2d3916633676faeee17d6cba4e660ca121220da1f80de1c828b57ce05e5b3a1ae89e2a280bad74f875e925695f15eb54c80cb",
            choice: "AcceptAdminTransfer",
            choiceArgument: {
              newAdmin:
                "SdkOther-s6-2d0cd0f1::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              ledgerCid:
                "0073969345e86184386b48a690945c1ab628fec0c3a608b31f53da2e1033f32863ca121220d3f4c78150012231875c995a11b4ab3426a18bf1e7cd201a74b6b383702abdc4",
              vettedFactory: {
                tag: "TransferFactoryCid",
                value:
                  "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
              },
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-d184578fadb89db3a1aad6905eb1adaea3272b2b2426403b72cbf32a8a2c12eb",
      actAs: [
        "SdkOther-s6-2d0cd0f1::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
      ],
      disclosedContracts: [
        {
          templateId:
            "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00cb3e59a0728166bee1471545ab504f0da3c2d3916633676faeee17d6cba4e660ca121220da1f80de1c828b57ce05e5b3a1ae89e2a280bad74f875e925695f15eb54c80cb",
          createdEventBlob:
            "CgMyLjES7Q4KRQDLPlmgcoFmvuFHFUWrUE8No8LTkWYzZ2+u7hfWy6TmYMoSEiDaH4DeHIKLV84F5bOhroniooC610+HXpJWlfFetUyAyxIDbnR0GmYKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi+glq9wkKSApGQkRudHQ6MWQxZTAzYmZlNTI0NmYwY2M5NTg5Y2QwN2FiZjAxNjAyZTlkM2FkMGEyMTQyY2FmZjZmNzk1MTI4MTcxMDYzZApjCmE6X1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQpjCmE6X1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmMKYTpfU2RrT3duZWRBZG1pbi1zNi1mYjlhMGY1ODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkBlNzZiZTU3MmM1NjRiYzEwMDc4MjUyMDc5OWM1NTU2MTI3NzQzYTQ3ZGJlMjU3NTc4N2IyYjhjYWQ5NmY5MGVlCgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5ChAKDkIMc2RrLW93bmVkLXM2ChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQDhkMzA4NTY1NmYzNjUwOTBmOGVmMmI4ODU5YTI1YmI0NjAwMDQ5YTVmNTViZTQxZTcwMzkwNGU2ZGYwNWUzZGIK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFAJi2+XmXDZfTDHnExb9h26JYpGiiqqTPRe/qS8zEEeStyhISIPSZY5L+DpNJbGHymrRGp4C2yCQM0tF8m7iHN2x+Eo0CCgQKAhAACgQKAhgCCmIKYFJeClw6WlNka090aGVyLXM2LTJkMGNkMGYxOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OSpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OSpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqX1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5MlpTZGtPdGhlci1zNi0yZDBjZDBmMTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk514jSuiRiBgBCKgomCiQIARIgJRFXS1OXo3ZiJ+Olhfq0s2pSNUnxiBm+zJ4dD4TJKswQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
        {
          templateId:
            "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "0073969345e86184386b48a690945c1ab628fec0c3a608b31f53da2e1033f32863ca121220d3f4c78150012231875c995a11b4ab3426a18bf1e7cd201a74b6b383702abdc4",
          createdEventBlob:
            "CgMyLjESgQYKRQBzlpNF6GGEOGtIppCUXBq2KP7Aw6YIsx9T2i4QM/MoY8oSEiDT9MeBUAEiMYdcmVoRtKs0JqGL8efNIBp0trODcCq9xBIDbnR0GmcKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsoCascCCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQpjCmE6X1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5ClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkBlNzZiZTU3MmM1NjRiYzEwMDc4MjUyMDc5OWM1NTU2MTI3NzQzYTQ3ZGJlMjU3NTc4N2IyYjhjYWQ5NmY5MGVlChAKDjIMMC4wMDAwMDAwMDAwCgQKAloAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5Ml9TZGtPd25lZEFkbWluLXM2LWZiOWEwZjU4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OTny9C61JGIGAEIqCiYKJAgBEiBko8zvFtuSvyPafEtiv6CeCNg5X+N5ORVoqGl2r/KdLhAe",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
        },
      ],
      synchronizerId:
        "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
      packageIdSelectionPreference: [
        "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93",
      ],
    },
    flowUrl:
      "/v1/flows/transfer?manager=e76be572c564bc100782520799c5556127743a47dbe2575787b2b8cad96f90ee&omit-preapproval=true",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00cb3e59a0728166bee1471545ab504f0da3c2d3916633676faeee17d6cba4e660ca121220da1f80de1c828b57ce05e5b3a1ae89e2a280bad74f875e925695f15eb54c80cb",
          createdEventBlob:
            "CgMyLjES7Q4KRQDLPlmgcoFmvuFHFUWrUE8No8LTkWYzZ2+u7hfWy6TmYMoSEiDaH4DeHIKLV84F5bOhroniooC610+HXpJWlfFetUyAyxIDbnR0GmYKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi+glq9wkKSApGQkRudHQ6MWQxZTAzYmZlNTI0NmYwY2M5NTg5Y2QwN2FiZjAxNjAyZTlkM2FkMGEyMTQyY2FmZjZmNzk1MTI4MTcxMDYzZApjCmE6X1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQpjCmE6X1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmMKYTpfU2RrT3duZWRBZG1pbi1zNi1mYjlhMGY1ODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkBlNzZiZTU3MmM1NjRiYzEwMDc4MjUyMDc5OWM1NTU2MTI3NzQzYTQ3ZGJlMjU3NTc4N2IyYjhjYWQ5NmY5MGVlCgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5ChAKDkIMc2RrLW93bmVkLXM2ChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQDhkMzA4NTY1NmYzNjUwOTBmOGVmMmI4ODU5YTI1YmI0NjAwMDQ5YTVmNTViZTQxZTcwMzkwNGU2ZGYwNWUzZGIK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFAJi2+XmXDZfTDHnExb9h26JYpGiiqqTPRe/qS8zEEeStyhISIPSZY5L+DpNJbGHymrRGp4C2yCQM0tF8m7iHN2x+Eo0CCgQKAhAACgQKAhgCCmIKYFJeClw6WlNka090aGVyLXM2LTJkMGNkMGYxOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OSpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OSpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqX1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5MlpTZGtPdGhlci1zNi0yZDBjZDBmMTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk514jSuiRiBgBCKgomCiQIARIgJRFXS1OXo3ZiJ+Olhfq0s2pSNUnxiBm+zJ4dD4TJKswQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            namespace:
              "ntt:1d1e03bfe5246f0cc9589cd07abf01602e9d3ad0a2142caff6f795128171063d",
            admin:
              "SdkOwnedAdmin-s6-fb9a0f58::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            nttCustody:
              "SdkNttCustody-s6-c812a76d::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            reserveCustodian:
              "SdkOwnedAdmin-s6-fb9a0f58::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            chainId: "75",
            managerId: "2",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "e76be572c564bc100782520799c5556127743a47dbe2575787b2b8cad96f90ee",
            },
            transceiverEmitterId: "2",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              id: "sdk-owned-s6",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "8d3085656f365090f8ef2b8859a25bb4600049a5f55be41e703904e6df05e3db",
            },
            peers: [
              [
                "2",
                {
                  managerAddress: {
                    tag: "NttManagerAddress",
                    value:
                      "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  transceiverAddress: {
                    tag: "EmitterAddress",
                    value:
                      "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  decimals: "18",
                },
              ],
            ],
            factory: {
              tag: "TransferFactoryCid",
              value:
                "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
            },
            paused: false,
            configEpoch: "1",
            pendingAdmin:
              "SdkOther-s6-2d0cd0f1::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
          contractId:
            "007d52cb6c755d7119536eceb552c3e7a39152e3de9f6615e9d7ccd8d35418fb96ca1212201890024f597e3fd20f3ccbaaf16673dc762aa8d7ddd47322f5612a938019bb26",
          createdEventBlob:
            "CgMyLjESngUKRQB9UstsdV1xGVNuzrVSw+ejkVLj3p9mFenXzNjTVBj7lsoSEiAYkAJPWX4/0g88y6rxZnPcdiqo193UcyL1YSqTgBm7JhINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYBApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJANzM0YmJhYTliZTk5MmYxYzg0MGM0OTQ3ZDYwYWFmYjI4MjkwOTdjZTBjZjUyNGY2ZTdmM2NlZDc5YzU5YmY4YwoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OTlz0zS1JGIGAEIqCiYKJAgBEiDZTwOauF4selEEQtbuf2SXRkj4mGMkywTxSWFtLm932BAe",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            owner:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            emitterId: "2",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "734bbaa9be992f1c840c4947d60aafb2829097ce0cf524f6e7f3ced79c59bf8c",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f73e33dd2e339a7480ccb06499eed81dd78f3a19b7b20458dd48a45f3a697a69ca1212202eb172096613138586ee09027fb2babe09d93780203bbd2a2b000ef1e576ac9f",
          createdEventBlob:
            "CgMyLjESowkKRQD3PjPdLjOadIDMsGSZ7tgd1486GbeyBFjdSKRfOml6acoSEiAusXIJZhMThYbuCQJ/srq+Cdk3gCA7vSorAA7x5XasnxINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk51LTAtCRiBgBCKgomCiQIARIgsjv7A6mjPPfjFVYwXC2v/EL0WyxW7rJ4hD4BW6/nZ6EQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            chainId: "75",
            governanceChainId: "1",
            governanceContract: {
              tag: "EmitterAddress",
              value:
                "0000000000000000000000000000000000000000000000000000000000000004",
            },
            guardianSetIndex: "0",
            guardianSets: [
              [
                "0",
                {
                  members: [
                    {
                      address: {
                        tag: "GuardianAddress",
                        value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                      },
                      publicKey: {
                        tag: "GuardianPublicKey",
                        value:
                          "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                      },
                    },
                  ],
                },
              ],
            ],
            messageFee: "0",
            messageFeeGovernanceTimestampSeconds: null,
            feeInstrument: {
              admin:
                "SdkFeeInstrumentAdmin-s6-4f1df03a::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s6-9b3970be::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "0073969345e86184386b48a690945c1ab628fec0c3a608b31f53da2e1033f32863ca121220d3f4c78150012231875c995a11b4ab3426a18bf1e7cd201a74b6b383702abdc4",
          createdEventBlob:
            "CgMyLjESgQYKRQBzlpNF6GGEOGtIppCUXBq2KP7Aw6YIsx9T2i4QM/MoY8oSEiDT9MeBUAEiMYdcmVoRtKs0JqGL8efNIBp0trODcCq9xBIDbnR0GmcKQGY5YjBiZWVmOWU1ZWNmOWMzZTYzN2VhYzFkNjc4OGM5ZmEyMDFhMGM5NGEyMmQxZjNkOWRhMzg1MzNkNTZhOTMSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsoCascCCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OQpjCmE6X1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5ClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkBlNzZiZTU3MmM1NjRiYzEwMDc4MjUyMDc5OWM1NTU2MTI3NzQzYTQ3ZGJlMjU3NTc4N2IyYjhjYWQ5NmY5MGVlChAKDjIMMC4wMDAwMDAwMDAwCgQKAloAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAwYjc5MzMzYTBmYTljNmM0ZjY0YmEyOWFmNDBlOWMzYzc3ZGYwNTZkZGUwMDBmNDk4OWE1NDI5ZDMxNDhiZTY5Ml9TZGtPd25lZEFkbWluLXM2LWZiOWEwZjU4OjoxMjIwMGI3OTMzM2EwZmE5YzZjNGY2NGJhMjlhZjQwZTljM2M3N2RmMDU2ZGRlMDAwZjQ5ODlhNTQyOWQzMTQ4YmU2OTny9C61JGIGAEIqCiYKJAgBEiBko8zvFtuSvyPafEtiv6CeCNg5X+N5ORVoqGl2r/KdLhAe",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            admin:
              "SdkOwnedAdmin-s6-fb9a0f58::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "e76be572c564bc100782520799c5556127743a47dbe2575787b2b8cad96f90ee",
            },
            balance: "0.0000000000",
            custodyHoldingCids: [],
          },
        },
        {
          role: "committed TransferFactory",
          templateId:
            "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "0098b6f979970d97d30c79c4c5bf61dba258a468a2aaa4cf45efea4bccc411e4adca121220f4996392fe0e93496c61f29ab446a780b6c8240cd2d17c9bb887376c7e128d02",
          createdEventBlob:
            "CgMyLjES0wMKRQCYtvl5lw2X0wx5xMW/YduiWKRooqqkz0Xv6kvMxBHkrcoSEiD0mWOS/g6TSWxh8pq0RqeAtsgkDNLRfJu4hzdsfhKNAhINdG9rZW4tY2lwMDA1NhpsCkAxMGIxNjEyMTUxYjQxN2IxNzgzMjM2OGNkMWQ5YmM5OWUwZGJhNTJjN2NhODQyYjY3MWY0NGIyZDYyMTY4NjJjEgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjkqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDBiNzkzMzNhMGZhOWM2YzRmNjRiYTI5YWY0MGU5YzNjNzdkZjA1NmRkZTAwMGY0OTg5YTU0MjlkMzE0OGJlNjk5aInntCRiBgBCKgomCiQIARIgo75lcGbTBQp828srcrL5cB80M9eQ4iklTAKMi3gyTuQQHg==",
          synchronizerId:
            "synchronizer-1::12209ecf4883b78ce9f793f1f7f99752d122d4b2637f493f125871cf607d67f9203e",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "e76be572c564bc100782520799c5556127743a47dbe2575787b2b8cad96f90ee",
          contractId:
            "00cb3e59a0728166bee1471545ab504f0da3c2d3916633676faeee17d6cba4e660ca121220da1f80de1c828b57ce05e5b3a1ae89e2a280bad74f875e925695f15eb54c80cb",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
            id: "sdk-owned-s6",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s6-fb9a0f58::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s6-fb9a0f58::12200b79333a0fa9c6c4f64ba29af40e9c3c77df056dde000f4989a5429d3148be69",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
      ],
    },
  },
};
