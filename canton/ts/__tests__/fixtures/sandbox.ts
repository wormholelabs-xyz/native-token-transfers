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
        "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
      instrumentAdmin:
        "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
      managerAddress:
        "0c4e64e31c274d23f95cb6a49afa3cf46f68ac19919bbac461bedf595d1a7463",
      tokenDecimals: 10,
      instrumentId: "sdk-owned-s7",
      reserveCustodian:
        "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
      transceiverAddress:
        "1b78e1931cad4246cc76f21f7520d65a2d73d095b344ab1ebcdc2c798d5cfef1",
    },
    guardianGovernance:
      "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
    burning: {
      admin:
        "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
      instrumentAdmin:
        "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
      managerAddress:
        "81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb",
      tokenDecimals: 8,
      instrumentId:
        "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
      reserveCustodian:
        "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
      transceiverAddress:
        "b10595bda81acac9dcbd40fc172f1ea4cbad1e31554a6400ba01eb36061b324d",
    },
    locking: {
      admin:
        "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
      instrumentAdmin:
        "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
      managerAddress:
        "3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2",
      tokenDecimals: 10,
      instrumentId: "sdk-lock-s7",
      reserveCustodian:
        "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
      transceiverAddress:
        "30de8123cb3aa57ceba7b5517b3bfff50ddf11e721806d1fcb25e6b92741d936",
    },
    nttCustody:
      "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
    user: "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
    other:
      "SdkOther-s7-2d0cd0f1::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
  },
  managers: {
    managers: [
      {
        managerAddress:
          "0c4e64e31c274d23f95cb6a49afa3cf46f68ac19919bbac461bedf595d1a7463",
        contractId:
          "000ab0942989923ba93360640fbe1f491651c806653ece864c2a44e4ce42321d3dca1212200fe3308af087bfd1b57f70b8928c1126f6066a98b455eb6387722ef9eee4916b",
        chainId: 75,
        managerId: "2",
        tokenConfig: "LockUnlock",
        instrumentId: {
          admin:
            "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          id: "sdk-owned-s7",
        },
        reserveCustodian:
          "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
        paused: false,
        tokenDecimals: 10,
        admin:
          "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
          "3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2",
        contractId:
          "002cc8e8647d84a3dd4cf55e184a72a0e3d5bdaf8557eb6f92ba2db3635187ea0eca121220a1d1b0d4aff2de55e337d4b9b5f8a1d2118ae6cf088a68ce290a4d24813d622b",
        chainId: 75,
        managerId: "1",
        tokenConfig: "LockUnlock",
        instrumentId: {
          admin:
            "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          id: "sdk-lock-s7",
        },
        reserveCustodian:
          "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
        paused: false,
        tokenDecimals: 10,
        admin:
          "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
          "81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb",
        contractId:
          "00f78c7715b4293e22f3df6ff48d7550fdf2e602f32190309a60418918b657d7e9ca1212208f348ce20a5ce5350ad10024d2aa027de85a86adfa6a426c79651d47beec6d51",
        chainId: 75,
        managerId: "0",
        tokenConfig: "BurnMint",
        instrumentId: {
          admin:
            "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
        },
        reserveCustodian:
          "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
        paused: false,
        tokenDecimals: 8,
        admin:
          "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
              "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00f78c7715b4293e22f3df6ff48d7550fdf2e602f32190309a60418918b657d7e9ca1212208f348ce20a5ce5350ad10024d2aa027de85a86adfa6a426c79651d47beec6d51",
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              transceiverEmitterCid:
                "001b3c4b03bdecf8880f297f7555ac75287c2d34bed7765087a2cc26958ce1877aca1212207cc849a1c40bec2fecc490918050277292a875fd49bd9e8e5d6734abba896bd0",
              coreStateCid:
                "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
              ledgerCid: null,
              recipientChain: "2",
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000aa",
              },
              rawAmount: "100000000",
              nonce: "1027747748",
              consistencyLevel: "0",
              inputHoldingCids: [
                "002406f0c1ef3251f3b411d351a01185199275a6231dd954a82f32344da2139328ca121220d830f9a1d39eab3c7624eb72ae69d950b831fc22dcf767fc4af9129c9177e27f",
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
                  "81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb",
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
        "ntt-private-send-4bbc3b226436f471f428516fbaeede64470bd35bae892bf9d25762d2f15c8d68",
      actAs: [
        "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
      ],
      disclosedContracts: [
        {
          templateId:
            "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00f78c7715b4293e22f3df6ff48d7550fdf2e602f32190309a60418918b657d7e9ca1212208f348ce20a5ce5350ad10024d2aa027de85a86adfa6a426c79651d47beec6d51",
          createdEventBlob:
            "CgMyLjES6g0KRQD3jHcVtCk+IvPfb/SNdVD98uYC8yGQMJpgQYkYtlfX6coSEiCPNIziClzlNQrRACTSqgJ96FqGrfpqQmx5ZR1HvuxtURIDbnR0GmYKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NTZlNDdjNzQxYTUxOTVjMzY2ODVmNGI1MzEwYzYzYjE5NGE3MDQ4NWE4MGE3NzJjOWZmNzI5ZDA0MjMzNTY1YgpiCmA6XlNka0J1cm5BZG1pbi1zNy00MGI1ZjA0Yjo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmMKYTpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKYgpgOl5TZGtCdXJuQWRtaW4tczctNDBiNWYwNGI6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAODE3NTdhNDk1OTdlMWU1M2ZhYjg2N2ZiZWJiMDQyNWEzMzIyODEyZDI4YTkyMjM4MGVmYzE1YWM1ZDFhYjRiYgoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKUQpPQk13b3JtaG9sZS1udHQ6MTk3ODc1ZjEyOGE1ODQ4YzIxNmMzZTM0ODAzYzdlNjQxMmNlODE5MzY3NzRmMDkxNWU3MjdlNTcyMTkwMjE3YgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAZjc2NzMyNTExMzBjYThkY2U1MDRmZDMxMTE3MGFlYmM4ZDZlMzI4NzZhMGQ3Nzc2ODM3NDU2YjliZjQxNDdkOArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAih6Uv20geNn67s1lvRIQ0g+S1i+E8A1GPqsrbCx+UZPKEhIgsd5LiYfRyL0nsA9TxQWT1Cxe7xgwznREYeXAhmIXAVMKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNy00MGI1ZjA0Yjo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqX1Nka050dEN1c3RvZHktczctYzgxMmE3NmQ6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxOSBL8q+7YQYAQioKJgokCAESIGmmSCm3P78rKh+Dk8bhZbGdye/Qss5ReEJyRsUFFFt6EB4=",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
        {
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:Emitter",
          contractId:
            "001b3c4b03bdecf8880f297f7555ac75287c2d34bed7765087a2cc26958ce1877aca1212207cc849a1c40bec2fecc490918050277292a875fd49bd9e8e5d6734abba896bd0",
          createdEventBlob:
            "CgMyLjESngUKRQAbPEsDvez4iA8pf3VVrHUofC00vtd2UIeizCaVjOGHesoSEiB8yEmhxAvsL+zEkJGAUCdykqh1/Um9no5dZzSruolr0BINd29ybWhvbGUtY29yZRpiCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAYjEwNTk1YmRhODFhY2FjOWRjYmQ0MGZjMTcyZjFlYTRjYmFkMWUzMTU1NGE2NDAwYmEwMWViMzYwNjFiMzI0ZAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MTkgS/Kvu2EGAEIqCiYKJAgBEiAfPd0c4vUKxsS/QHAJ2VfL02VEwkcbbZ/MPlUmzZTQjBAe",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
        {
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:CoreState",
          contractId:
            "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
          createdEventBlob:
            "CgMyLjESowkKRQD2tTQQ2z+D3nhXMFd/O1xAXZu+polOdXtqHyoXKZkiacoSEiDQ4s1RKf37tsl2aYE/hECaiCX2qrE0EmRDYsmnCNxmyBINd29ybWhvbGUtY29yZRpkCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNy00ZjFkZjAzYTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM3LTliMzk3MGJlOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgJiACpfU2RrRmVlQ3VzdG9keS1zNy05YjM5NzBiZTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5dM69r7thBgBCKgomCiQIARIgBiSN5Zm8m7TgYsr3t1jtzCt1+x9nrPTzV+JbzaJ0cwoQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
          createdEventBlob:
            "CgMyLjES0wMKRQCKHpS/bSB42fruzWW9EhDSD5LWL4TwDUY+qytsLH5Rk8oSEiCx3kuJh9HIvSewD1PFBZPULF7vGDDOdERh5cCGYhcBUxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5/nbZr7thBgBCKgomCiQIARIg7j8BSihbMIRd7SbI9m4KYxnmpYUPr0cWzkfdwHo7igMQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
      ],
      synchronizerId:
        "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
      packageIdSelectionPreference: [
        "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca",
      ],
    },
    flowUrl:
      "/v1/flows/transfer?manager=81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00f78c7715b4293e22f3df6ff48d7550fdf2e602f32190309a60418918b657d7e9ca1212208f348ce20a5ce5350ad10024d2aa027de85a86adfa6a426c79651d47beec6d51",
          createdEventBlob:
            "CgMyLjES6g0KRQD3jHcVtCk+IvPfb/SNdVD98uYC8yGQMJpgQYkYtlfX6coSEiCPNIziClzlNQrRACTSqgJ96FqGrfpqQmx5ZR1HvuxtURIDbnR0GmYKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NTZlNDdjNzQxYTUxOTVjMzY2ODVmNGI1MzEwYzYzYjE5NGE3MDQ4NWE4MGE3NzJjOWZmNzI5ZDA0MjMzNTY1YgpiCmA6XlNka0J1cm5BZG1pbi1zNy00MGI1ZjA0Yjo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmMKYTpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKYgpgOl5TZGtCdXJuQWRtaW4tczctNDBiNWYwNGI6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAODE3NTdhNDk1OTdlMWU1M2ZhYjg2N2ZiZWJiMDQyNWEzMzIyODEyZDI4YTkyMjM4MGVmYzE1YWM1ZDFhYjRiYgoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKUQpPQk13b3JtaG9sZS1udHQ6MTk3ODc1ZjEyOGE1ODQ4YzIxNmMzZTM0ODAzYzdlNjQxMmNlODE5MzY3NzRmMDkxNWU3MjdlNTcyMTkwMjE3YgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAZjc2NzMyNTExMzBjYThkY2U1MDRmZDMxMTE3MGFlYmM4ZDZlMzI4NzZhMGQ3Nzc2ODM3NDU2YjliZjQxNDdkOArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAih6Uv20geNn67s1lvRIQ0g+S1i+E8A1GPqsrbCx+UZPKEhIgsd5LiYfRyL0nsA9TxQWT1Cxe7xgwznREYeXAhmIXAVMKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNy00MGI1ZjA0Yjo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqX1Nka050dEN1c3RvZHktczctYzgxMmE3NmQ6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxOSBL8q+7YQYAQioKJgokCAESIGmmSCm3P78rKh+Dk8bhZbGdye/Qss5ReEJyRsUFFFt6EB4=",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            namespace:
              "ntt:56e47c741a5195c36685f4b5310c63b194a70485a80a772c9ff729d04233565b",
            admin:
              "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            nttCustody:
              "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            reserveCustodian:
              "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            chainId: "75",
            managerId: "0",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb",
            },
            transceiverEmitterId: "0",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
            },
            tokenConfig: "BurnMint",
            tokenDecimals: "8",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "f7673251130ca8dce504fd311170aebc8d6e32876a0d7776837456b9bf4147d8",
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
                "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
            },
            paused: false,
            configEpoch: "1",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:Emitter",
          contractId:
            "001b3c4b03bdecf8880f297f7555ac75287c2d34bed7765087a2cc26958ce1877aca1212207cc849a1c40bec2fecc490918050277292a875fd49bd9e8e5d6734abba896bd0",
          createdEventBlob:
            "CgMyLjESngUKRQAbPEsDvez4iA8pf3VVrHUofC00vtd2UIeizCaVjOGHesoSEiB8yEmhxAvsL+zEkJGAUCdykqh1/Um9no5dZzSruolr0BINd29ybWhvbGUtY29yZRpiCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAYjEwNTk1YmRhODFhY2FjOWRjYmQ0MGZjMTcyZjFlYTRjYmFkMWUzMTU1NGE2NDAwYmEwMWViMzYwNjFiMzI0ZAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MTkgS/Kvu2EGAEIqCiYKJAgBEiAfPd0c4vUKxsS/QHAJ2VfL02VEwkcbbZ/MPlUmzZTQjBAe",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            owner:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            emitterId: "0",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "b10595bda81acac9dcbd40fc172f1ea4cbad1e31554a6400ba01eb36061b324d",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:CoreState",
          contractId:
            "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
          createdEventBlob:
            "CgMyLjESowkKRQD2tTQQ2z+D3nhXMFd/O1xAXZu+polOdXtqHyoXKZkiacoSEiDQ4s1RKf37tsl2aYE/hECaiCX2qrE0EmRDYsmnCNxmyBINd29ybWhvbGUtY29yZRpkCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNy00ZjFkZjAzYTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM3LTliMzk3MGJlOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgJiACpfU2RrRmVlQ3VzdG9keS1zNy05YjM5NzBiZTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5dM69r7thBgBCKgomCiQIARIgBiSN5Zm8m7TgYsr3t1jtzCt1+x9nrPTzV+JbzaJ0cwoQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
                "SdkFeeInstrumentAdmin-s7-4f1df03a::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s7-9b3970be::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            consumedGovernance: [],
          },
        },
        {
          role: "committed canonical CoinFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
          createdEventBlob:
            "CgMyLjES0wMKRQCKHpS/bSB42fruzWW9EhDSD5LWL4TwDUY+qytsLH5Rk8oSEiCx3kuJh9HIvSewD1PFBZPULF7vGDDOdERh5cCGYhcBUxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5/nbZr7thBgBCKgomCiQIARIg7j8BSihbMIRd7SbI9m4KYxnmpYUPr0cWzkfdwHo7igMQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "0c4e64e31c274d23f95cb6a49afa3cf46f68ac19919bbac461bedf595d1a7463",
          contractId:
            "000ab0942989923ba93360640fbe1f491651c806653ece864c2a44e4ce42321d3dca1212200fe3308af087bfd1b57f70b8928c1126f6066a98b455eb6387722ef9eee4916b",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "sdk-owned-s7",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
            "3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2",
          contractId:
            "002cc8e8647d84a3dd4cf55e184a72a0e3d5bdaf8557eb6f92ba2db3635187ea0eca121220a1d1b0d4aff2de55e337d4b9b5f8a1d2118ae6cf088a68ce290a4d24813d622b",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "sdk-lock-s7",
          },
          reserveCustodian:
            "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
            "81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb",
          contractId:
            "00f78c7715b4293e22f3df6ff48d7550fdf2e602f32190309a60418918b657d7e9ca1212208f348ce20a5ce5350ad10024d2aa027de85a86adfa6a426c79651d47beec6d51",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
          },
          reserveCustodian:
            "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
    holdings: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 268,
              nodeId: 1,
              contractId:
                "003b7466119803c2aef2b821081db13ab2e5a9b1fb74a3e66b653ca627cc980cc5ca121220471cd73f67d8a601da65a6ffd94b7c163392729dddf789bd2b9aaa7afa0e7d91",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                  id: "sdk-lock-s7",
                },
                owner:
                  "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
                      "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                      id: "sdk-lock-s7",
                    },
                    amount: "100.0000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
                },
              ],
              witnessParties: [
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              signatories: [
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              observers: [],
              createdAt: "2026-12-03T14:36:43.890390Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI+wISBNRvn8E=",
      },
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 272,
              nodeId: 9,
              contractId:
                "002406f0c1ef3251f3b411d351a01185199275a6231dd954a82f32344da2139328ca121220d830f9a1d39eab3c7624eb72ae69d950b831fc22dcf767fc4af9129c9177e27f",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                  id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
                },
                owner:
                  "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
                      "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                      id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
                    },
                    amount: "2.5000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
                },
              ],
              witnessParties: [
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              signatories: [
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              observers: [],
              createdAt: "2026-12-03T14:36:58.373798Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIhAMSBNRvn8E=",
      },
    ],
    transaction: {
      updateId:
        "12202181995882c2fd47b58ecb089f5ab572a5f1e66934fa8db5d85560d9223950d3",
      commandId:
        "ntt-private-send-4bbc3b226436f471f428516fbaeede64470bd35bae892bf9d25762d2f15c8d68",
      workflowId: "",
      effectiveAt: "2026-12-03T14:37:04.457466Z",
      events: [
        {
          ExercisedEvent: {
            offset: 276,
            nodeId: 0,
            contractId:
              "00f78c7715b4293e22f3df6ff48d7550fdf2e602f32190309a60418918b657d7e9ca1212208f348ce20a5ce5350ad10024d2aa027de85a86adfa6a426c79651d47beec6d51",
            templateId:
              "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              transceiverEmitterCid:
                "001b3c4b03bdecf8880f297f7555ac75287c2d34bed7765087a2cc26958ce1877aca1212207cc849a1c40bec2fecc490918050277292a875fd49bd9e8e5d6734abba896bd0",
              coreStateCid:
                "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
              ledgerCid: null,
              recipientChain: "2",
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000aa",
              },
              rawAmount: "100000000",
              nonce: "1027747748",
              consistencyLevel: "0",
              inputHoldingCids: [
                "002406f0c1ef3251f3b411d351a01185199275a6231dd954a82f32344da2139328ca121220d830f9a1d39eab3c7624eb72ae69d950b831fc22dcf767fc4af9129c9177e27f",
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
                  "81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb",
              },
              expectedRecipientManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              },
            },
            actingParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 10,
            exerciseResult: {
              registrar:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              owner:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              emitterId: "0",
              sequence: "2",
              nonce: "1027747748",
              consistencyLevel: "0",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff1081757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002e51ff33d0f3e2ddf12505918b2eb380475ae2e4a959669a7ab6fc89f2cab0164004f994e5454080000000005f5e100f7673251130ca8dce504fd311170aebc8d6e32876a0d7776837456b9bf4147d800000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
            },
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 276,
            nodeId: 3,
            contractId:
              "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "9cc2cbc838ef38dc2c7f34014c9c452bcf71b8e2a4f939235fc0b5d0924b185e:Splice.Api.Token.BurnMintV1:BurnMintFactory",
            choice: "BurnMintFactory_BurnMint",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
              },
              inputHoldingCids: [
                "002406f0c1ef3251f3b411d351a01185199275a6231dd954a82f32344da2139328ca121220d830f9a1d39eab3c7624eb72ae69d950b831fc22dcf767fc4af9129c9177e27f",
              ],
              outputs: [
                {
                  owner:
                    "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                  amount: "1.5000000000",
                  context: {
                    values: {},
                  },
                },
              ],
              extraActors: [
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 6,
            exerciseResult: {
              outputCids: [
                "0045b65a13e675402e964e528410e05a252108608f87047428cb9b6326e217f50aca121220935a26386ad0188e597ab9116d76548bcfb1236e73bb6e5367e6afe1f40f40ed",
              ],
            },
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 276,
            nodeId: 5,
            contractId:
              "002406f0c1ef3251f3b411d351a01185199275a6231dd954a82f32344da2139328ca121220d830f9a1d39eab3c7624eb72ae69d950b831fc22dcf767fc4af9129c9177e27f",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            interfaceId:
              "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
            choice: "Archive",
            choiceArgument: {},
            actingParties: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
            offset: 276,
            nodeId: 6,
            contractId:
              "0045b65a13e675402e964e528410e05a252108608f87047428cb9b6326e217f50aca121220935a26386ad0188e597ab9116d76548bcfb1236e73bb6e5367e6afe1f40f40ed",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
              },
              owner:
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              amount: "1.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            signatories: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            observers: [],
            createdAt: "2026-12-03T14:37:04.457466Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
        {
          ExercisedEvent: {
            offset: 276,
            nodeId: 7,
            contractId:
              "001b3c4b03bdecf8880f297f7555ac75287c2d34bed7765087a2cc26958ce1877aca1212207cc849a1c40bec2fecc490918050277292a875fd49bd9e8e5d6734abba896bd0",
            templateId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:Emitter",
            interfaceId: null,
            choice: "PublishMessage",
            choiceArgument: {
              nonce: "1027747748",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff1081757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002e51ff33d0f3e2ddf12505918b2eb380475ae2e4a959669a7ab6fc89f2cab0164004f994e5454080000000005f5e100f7673251130ca8dce504fd311170aebc8d6e32876a0d7776837456b9bf4147d800000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
              consistencyLevel: "0",
              coreStateCid:
                "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
              payer:
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            },
            actingParties: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 10,
            exerciseResult: {
              _1: "00868ff3f290e4f740893c6eed7d0d4b3baa790859fecd71cb9a2ca01994624b49ca121220caea6d8f41d48c7f7e733085f353c5482b04afe086b472218894e662397e44eb",
              _2: {
                registrar:
                  "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                owner:
                  "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                emitterId: "0",
                sequence: "2",
                nonce: "1027747748",
                consistencyLevel: "0",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff1081757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002e51ff33d0f3e2ddf12505918b2eb380475ae2e4a959669a7ab6fc89f2cab0164004f994e5454080000000005f5e100f7673251130ca8dce504fd311170aebc8d6e32876a0d7776837456b9bf4147d800000000000000000000000000000000000000000000000000000000000000aa00020000",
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
            offset: 276,
            nodeId: 8,
            contractId:
              "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
            templateId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            },
            actingParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 8,
            exerciseResult:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 276,
            nodeId: 9,
            contractId:
              "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
            templateId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "ChargeMessageFee",
            choiceArgument: {
              payer:
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            },
            actingParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 9,
            exerciseResult:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 276,
            nodeId: 10,
            contractId:
              "00868ff3f290e4f740893c6eed7d0d4b3baa790859fecd71cb9a2ca01994624b49ca121220caea6d8f41d48c7f7e733085f353c5482b04afe086b472218894e662397e44eb",
            templateId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:Emitter",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              owner:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              emitterId: "0",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "b10595bda81acac9dcbd40fc172f1ea4cbad1e31554a6400ba01eb36061b324d",
              },
              sequence: "3",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            signatories: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            observers: [],
            createdAt: "2026-12-03T14:37:04.457466Z",
            packageName: "wormhole-core",
            representativePackageId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16",
            acsDelta: false,
          },
        },
      ],
      offset: 276,
      synchronizerId:
        "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
      traceContext: {
        traceparent: "00-bf6aff27f7cf190c15a59c0613985d21-24e934fee6ad715b-03",
        tracestate: null,
      },
      recordTime: "2026-12-03T14:37:04.478064Z",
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
              "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "002cc8e8647d84a3dd4cf55e184a72a0e3d5bdaf8557eb6f92ba2db3635187ea0eca121220a1d1b0d4aff2de55e337d4b9b5f8a1d2118ae6cf088a68ce290a4d24813d622b",
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              transceiverEmitterCid:
                "0045f9f0d03be5f59fbd6da4a3114a4f075cb29b6a2ce9bfc1723cef012192e5bdca121220bb9b624e439018bc7e60a87ef8bcdf242699669ff0df580fcd6974c68060b361",
              coreStateCid:
                "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
              ledgerCid:
                "00a7327a42937d33194e22b4bdd285656715ac5985029c08d989764f9c2db7c5cfca12122054ac0c90123c2ace7032f153073c8823a80e1a665911eb855015ed867a48a5df",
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
                "003b7466119803c2aef2b821081db13ab2e5a9b1fb74a3e66b653ca627cc980cc5ca121220471cd73f67d8a601da65a6ffd94b7c163392729dddf789bd2b9aaa7afa0e7d91",
              ],
              feeAllocation: null,
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "00708c61157097d06c8314f4f5987be51b819574ac7cc0c331d1cbf8eab9e014cfca121220f772ee1becb8fefa40d3497a777ee4ed0158e6ff6a524f4719cb421399b95184",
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
                  "3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2",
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
        "ntt-private-send-119195698457221e30d7681bfd551d4d2f12ce787d0a8807d589ffab5a1c58ae",
      actAs: [
        "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
      ],
      disclosedContracts: [
        {
          templateId:
            "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "002cc8e8647d84a3dd4cf55e184a72a0e3d5bdaf8557eb6f92ba2db3635187ea0eca121220a1d1b0d4aff2de55e337d4b9b5f8a1d2118ae6cf088a68ce290a4d24813d622b",
          createdEventBlob:
            "CgMyLjES0wwKRQAsyOhkfYSj3Uz1XhhKcqDj1b2vhVfrb5K6LbNjUYfqDsoSEiCh0bDUr/LeVeM31Lm1+KHSEYrmzwiKaM4pCk0kgT1iKxIDbnR0GmYKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6ZmYwMTI2ZTNjMDM1OTYzNzIwZGViYTljNzBjNjg4OGE0YTBmN2RlZjc5ZTAyZjQwMTc4OTRmMzA4NmZhOGE2ZgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmMKYTpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKYwphOl9TZGtOdHRDdXN0b2R5LXM3LWM4MTJhNzZkOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDNiNzRlMzgwNjYyNGQzMTMzZDM4NGY4ZWQ2MzNhMTQ0MWRhM2QzZGJkM2NiNTllMmQ3ZDRjMmVhZjAxYTliZTIKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKDwoNQgtzZGstbG9jay1zNwoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkA2M2JmNDBlMjQyYmNmMDFhNjQ3NGM0MTE2NDRhMTc3YWFhYWJmZTU4NzU3MjBmOTc3NGU2NWU0ZTU4ZmJlMzliCtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQCKHpS/bSB42fruzWW9EhDSD5LWL4TwDUY+qytsLH5Rk8oSEiCx3kuJh9HIvSewD1PFBZPULF7vGDDOdERh5cCGYhcBUwoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MSpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5D2YQsLthBgBCKgomCiQIARIgPCd32ABzHa6S0TTr7dV4/VP2oHUgFWbPaLBc/i/WVsEQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
        {
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:Emitter",
          contractId:
            "0045f9f0d03be5f59fbd6da4a3114a4f075cb29b6a2ce9bfc1723cef012192e5bdca121220bb9b624e439018bc7e60a87ef8bcdf242699669ff0df580fcd6974c68060b361",
          createdEventBlob:
            "CgMyLjESngUKRQBF+fDQO+X1n71tpKMRSk8HXLKbaizpv8FyPO8BIZLlvcoSEiC7m2JOQ5AYvH5gqH74vN8kJplmn/DfWA/NaXTGgGCzYRINd29ybWhvbGUtY29yZRpiCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgIYAgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMzBkZTgxMjNjYjNhYTU3Y2ViYTdiNTUxN2IzYmZmZjUwZGRmMTFlNzIxODA2ZDFmY2IyNWU2YjkyNzQxZDkzNgoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MTmNZguwu2EGAEIqCiYKJAgBEiDaIdz6xJQ3QsCiNg9qD4W/vumOmcXeHj86CqAraymqkxAe",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
        {
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:CoreState",
          contractId:
            "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
          createdEventBlob:
            "CgMyLjESowkKRQD2tTQQ2z+D3nhXMFd/O1xAXZu+polOdXtqHyoXKZkiacoSEiDQ4s1RKf37tsl2aYE/hECaiCX2qrE0EmRDYsmnCNxmyBINd29ybWhvbGUtY29yZRpkCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNy00ZjFkZjAzYTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM3LTliMzk3MGJlOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgJiACpfU2RrRmVlQ3VzdG9keS1zNy05YjM5NzBiZTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5dM69r7thBgBCKgomCiQIARIgBiSN5Zm8m7TgYsr3t1jtzCt1+x9nrPTzV+JbzaJ0cwoQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
        {
          templateId:
            "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "00a7327a42937d33194e22b4bdd285656715ac5985029c08d989764f9c2db7c5cfca12122054ac0c90123c2ace7032f153073c8823a80e1a665911eb855015ed867a48a5df",
          createdEventBlob:
            "CgMyLjESqAUKRQCnMnpCk30zGU4itL3ShWVnFaxZhQKcCNmJdk+cLbfFz8oSEiBUrAyQEjwqznAy8VMHPIgjqA4aZlkR64VQFe2Gekil3xIDbnR0GmcKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyItICas8CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDNiNzRlMzgwNjYyNGQzMTMzZDM4NGY4ZWQ2MzNhMTQ0MWRhM2QzZGJkM2NiNTllMmQ3ZDRjMmVhZjAxYTliZTIKEAoOMgwwLjAwMDAwMDAwMDAKBAoCWgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5D2YQsLthBgBCKgomCiQIARIgErluFcEJ6dbM5SETvQS720KwFczGqMM03Ojrq/6776IQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
          createdEventBlob:
            "CgMyLjES0wMKRQCKHpS/bSB42fruzWW9EhDSD5LWL4TwDUY+qytsLH5Rk8oSEiCx3kuJh9HIvSewD1PFBZPULF7vGDDOdERh5cCGYhcBUxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5/nbZr7thBgBCKgomCiQIARIg7j8BSihbMIRd7SbI9m4KYxnmpYUPr0cWzkfdwHo7igMQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "00708c61157097d06c8314f4f5987be51b819574ac7cc0c331d1cbf8eab9e014cfca121220f772ee1becb8fefa40d3497a777ee4ed0158e6ff6a524f4719cb421399b95184",
          createdEventBlob:
            "CgMyLjESvQUKRQBwjGEVcJfQbIMU9PWYe+UbgZV0rHzAwzHRy/jqueAUz8oSEiD3cu4b7Lj++kDTSXp3fuTtAVjm/2pST0cZy0ITmblRhBINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIu4BausBCmMKYTpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKDwoNQgtzZGstbG9jay1zNypfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5re0tsLthBgBCKgomCiQIARIgRw3doEpwCiZm/lbZeDIJkmggKpRxD/Y0hCzuQEziSbAQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
      ],
      synchronizerId:
        "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
      packageIdSelectionPreference: [
        "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca",
      ],
    },
    flowUrl:
      "/v1/flows/transfer?manager=3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "002cc8e8647d84a3dd4cf55e184a72a0e3d5bdaf8557eb6f92ba2db3635187ea0eca121220a1d1b0d4aff2de55e337d4b9b5f8a1d2118ae6cf088a68ce290a4d24813d622b",
          createdEventBlob:
            "CgMyLjES0wwKRQAsyOhkfYSj3Uz1XhhKcqDj1b2vhVfrb5K6LbNjUYfqDsoSEiCh0bDUr/LeVeM31Lm1+KHSEYrmzwiKaM4pCk0kgT1iKxIDbnR0GmYKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6ZmYwMTI2ZTNjMDM1OTYzNzIwZGViYTljNzBjNjg4OGE0YTBmN2RlZjc5ZTAyZjQwMTc4OTRmMzA4NmZhOGE2ZgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmMKYTpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKYwphOl9TZGtOdHRDdXN0b2R5LXM3LWM4MTJhNzZkOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDNiNzRlMzgwNjYyNGQzMTMzZDM4NGY4ZWQ2MzNhMTQ0MWRhM2QzZGJkM2NiNTllMmQ3ZDRjMmVhZjAxYTliZTIKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKDwoNQgtzZGstbG9jay1zNwoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkA2M2JmNDBlMjQyYmNmMDFhNjQ3NGM0MTE2NDRhMTc3YWFhYWJmZTU4NzU3MjBmOTc3NGU2NWU0ZTU4ZmJlMzliCtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQCKHpS/bSB42fruzWW9EhDSD5LWL4TwDUY+qytsLH5Rk8oSEiCx3kuJh9HIvSewD1PFBZPULF7vGDDOdERh5cCGYhcBUwoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MSpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5D2YQsLthBgBCKgomCiQIARIgPCd32ABzHa6S0TTr7dV4/VP2oHUgFWbPaLBc/i/WVsEQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            namespace:
              "ntt:ff0126e3c035963720deba9c70c6888a4a0f7def79e02f4017894f3086fa8a6f",
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            nttCustody:
              "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            reserveCustodian:
              "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            chainId: "75",
            managerId: "1",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2",
            },
            transceiverEmitterId: "1",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              id: "sdk-lock-s7",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "63bf40e242bcf01a6474c411644a177aaaabfe5875720f9774e65e4e58fbe39b",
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
                "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
            },
            paused: false,
            configEpoch: "2",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:Emitter",
          contractId:
            "0045f9f0d03be5f59fbd6da4a3114a4f075cb29b6a2ce9bfc1723cef012192e5bdca121220bb9b624e439018bc7e60a87ef8bcdf242699669ff0df580fcd6974c68060b361",
          createdEventBlob:
            "CgMyLjESngUKRQBF+fDQO+X1n71tpKMRSk8HXLKbaizpv8FyPO8BIZLlvcoSEiC7m2JOQ5AYvH5gqH74vN8kJplmn/DfWA/NaXTGgGCzYRINd29ybWhvbGUtY29yZRpiCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgIYAgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMzBkZTgxMjNjYjNhYTU3Y2ViYTdiNTUxN2IzYmZmZjUwZGRmMTFlNzIxODA2ZDFmY2IyNWU2YjkyNzQxZDkzNgoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MTmNZguwu2EGAEIqCiYKJAgBEiDaIdz6xJQ3QsCiNg9qD4W/vumOmcXeHj86CqAraymqkxAe",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            owner:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            emitterId: "1",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "30de8123cb3aa57ceba7b5517b3bfff50ddf11e721806d1fcb25e6b92741d936",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:CoreState",
          contractId:
            "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
          createdEventBlob:
            "CgMyLjESowkKRQD2tTQQ2z+D3nhXMFd/O1xAXZu+polOdXtqHyoXKZkiacoSEiDQ4s1RKf37tsl2aYE/hECaiCX2qrE0EmRDYsmnCNxmyBINd29ybWhvbGUtY29yZRpkCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNy00ZjFkZjAzYTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM3LTliMzk3MGJlOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgJiACpfU2RrRmVlQ3VzdG9keS1zNy05YjM5NzBiZTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5dM69r7thBgBCKgomCiQIARIgBiSN5Zm8m7TgYsr3t1jtzCt1+x9nrPTzV+JbzaJ0cwoQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
                "SdkFeeInstrumentAdmin-s7-4f1df03a::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s7-9b3970be::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            consumedGovernance: [],
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "00a7327a42937d33194e22b4bdd285656715ac5985029c08d989764f9c2db7c5cfca12122054ac0c90123c2ace7032f153073c8823a80e1a665911eb855015ed867a48a5df",
          createdEventBlob:
            "CgMyLjESqAUKRQCnMnpCk30zGU4itL3ShWVnFaxZhQKcCNmJdk+cLbfFz8oSEiBUrAyQEjwqznAy8VMHPIgjqA4aZlkR64VQFe2Gekil3xIDbnR0GmcKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyItICas8CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDNiNzRlMzgwNjYyNGQzMTMzZDM4NGY4ZWQ2MzNhMTQ0MWRhM2QzZGJkM2NiNTllMmQ3ZDRjMmVhZjAxYTliZTIKEAoOMgwwLjAwMDAwMDAwMDAKBAoCWgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5D2YQsLthBgBCKgomCiQIARIgErluFcEJ6dbM5SETvQS720KwFczGqMM03Ojrq/6776IQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2",
            },
            balance: "0.0000000000",
            custodyHoldingCids: [],
          },
        },
        {
          role: "committed TransferFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
          createdEventBlob:
            "CgMyLjES0wMKRQCKHpS/bSB42fruzWW9EhDSD5LWL4TwDUY+qytsLH5Rk8oSEiCx3kuJh9HIvSewD1PFBZPULF7vGDDOdERh5cCGYhcBUxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5/nbZr7thBgBCKgomCiQIARIg7j8BSihbMIRd7SbI9m4KYxnmpYUPr0cWzkfdwHo7igMQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          },
        },
        {
          role: "custodian TransferPreapproval",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "00708c61157097d06c8314f4f5987be51b819574ac7cc0c331d1cbf8eab9e014cfca121220f772ee1becb8fefa40d3497a777ee4ed0158e6ff6a524f4719cb421399b95184",
          createdEventBlob:
            "CgMyLjESvQUKRQBwjGEVcJfQbIMU9PWYe+UbgZV0rHzAwzHRy/jqueAUz8oSEiD3cu4b7Lj++kDTSXp3fuTtAVjm/2pST0cZy0ITmblRhBINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIu4BausBCmMKYTpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKDwoNQgtzZGstbG9jay1zNypfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5re0tsLthBgBCKgomCiQIARIgRw3doEpwCiZm/lbZeDIJkmggKpRxD/Y0hCzuQEziSbAQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            owner:
              "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              id: "sdk-lock-s7",
            },
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "0c4e64e31c274d23f95cb6a49afa3cf46f68ac19919bbac461bedf595d1a7463",
          contractId:
            "000ab0942989923ba93360640fbe1f491651c806653ece864c2a44e4ce42321d3dca1212200fe3308af087bfd1b57f70b8928c1126f6066a98b455eb6387722ef9eee4916b",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "sdk-owned-s7",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
            "3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2",
          contractId:
            "002cc8e8647d84a3dd4cf55e184a72a0e3d5bdaf8557eb6f92ba2db3635187ea0eca121220a1d1b0d4aff2de55e337d4b9b5f8a1d2118ae6cf088a68ce290a4d24813d622b",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "sdk-lock-s7",
          },
          reserveCustodian:
            "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
            "81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb",
          contractId:
            "00f78c7715b4293e22f3df6ff48d7550fdf2e602f32190309a60418918b657d7e9ca1212208f348ce20a5ce5350ad10024d2aa027de85a86adfa6a426c79651d47beec6d51",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
          },
          reserveCustodian:
            "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
    holdings: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 268,
              nodeId: 1,
              contractId:
                "003b7466119803c2aef2b821081db13ab2e5a9b1fb74a3e66b653ca627cc980cc5ca121220471cd73f67d8a601da65a6ffd94b7c163392729dddf789bd2b9aaa7afa0e7d91",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                  id: "sdk-lock-s7",
                },
                owner:
                  "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
                      "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                      id: "sdk-lock-s7",
                    },
                    amount: "100.0000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
                },
              ],
              witnessParties: [
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              signatories: [
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              observers: [],
              createdAt: "2026-12-03T14:36:43.890390Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI+wISBLcQnYo=",
      },
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 276,
              nodeId: 6,
              contractId:
                "0045b65a13e675402e964e528410e05a252108608f87047428cb9b6326e217f50aca121220935a26386ad0188e597ab9116d76548bcfb1236e73bb6e5367e6afe1f40f40ed",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                  id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
                },
                owner:
                  "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
                      "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                      id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
                    },
                    amount: "1.5000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
                },
              ],
              witnessParties: [
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              signatories: [
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              observers: [],
              createdAt: "2026-12-03T14:37:04.457466Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIiAMSBLcQnYo=",
      },
    ],
    transaction: {
      updateId:
        "1220fc99e649db1c08a20517540ed7c80e66306b2fb51c8a02d5492c9d3607bd2e2c",
      commandId:
        "ntt-private-send-119195698457221e30d7681bfd551d4d2f12ce787d0a8807d589ffab5a1c58ae",
      workflowId: "",
      effectiveAt: "2026-12-03T14:37:04.878946Z",
      events: [
        {
          ExercisedEvent: {
            offset: 279,
            nodeId: 0,
            contractId:
              "002cc8e8647d84a3dd4cf55e184a72a0e3d5bdaf8557eb6f92ba2db3635187ea0eca121220a1d1b0d4aff2de55e337d4b9b5f8a1d2118ae6cf088a68ce290a4d24813d622b",
            templateId:
              "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              transceiverEmitterCid:
                "0045f9f0d03be5f59fbd6da4a3114a4f075cb29b6a2ce9bfc1723cef012192e5bdca121220bb9b624e439018bc7e60a87ef8bcdf242699669ff0df580fcd6974c68060b361",
              coreStateCid:
                "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
              ledgerCid:
                "00a7327a42937d33194e22b4bdd285656715ac5985029c08d989764f9c2db7c5cfca12122054ac0c90123c2ace7032f153073c8823a80e1a665911eb855015ed867a48a5df",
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
                "003b7466119803c2aef2b821081db13ab2e5a9b1fb74a3e66b653ca627cc980cc5ca121220471cd73f67d8a601da65a6ffd94b7c163392729dddf789bd2b9aaa7afa0e7d91",
              ],
              feeAllocation: null,
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "00708c61157097d06c8314f4f5987be51b819574ac7cc0c331d1cbf8eab9e014cfca121220f772ee1becb8fefa40d3497a777ee4ed0158e6ff6a524f4719cb421399b95184",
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
                  "3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2",
              },
              expectedRecipientManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              },
            },
            actingParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 16,
            exerciseResult: {
              registrar:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              owner:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              emitterId: "1",
              sequence: "2",
              nonce: "7",
              consistencyLevel: "0",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff103b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002e51ff33d0f3e2ddf12505918b2eb380475ae2e4a959669a7ab6fc89f2cab0164004f994e5454080000000008f0d18063bf40e242bcf01a6474c411644a177aaaabfe5875720f9774e65e4e58fbe39b00000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
            },
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 279,
            nodeId: 4,
            contractId:
              "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "55ba4deb0ad4662c4168b39859738a0e91388d252286480c7331b3f71a517281:Splice.Api.Token.TransferInstructionV1:TransferFactory",
            choice: "TransferFactory_Transfer",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              transfer: {
                sender:
                  "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                receiver:
                  "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                amount: "1.5000000000",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                  id: "sdk-lock-s7",
                },
                requestedAt: "2026-12-03T14:37:04.878946Z",
                executeBefore: "2026-12-04T14:37:04.878946Z",
                inputHoldingCids: [
                  "003b7466119803c2aef2b821081db13ab2e5a9b1fb74a3e66b653ca627cc980cc5ca121220471cd73f67d8a601da65a6ffd94b7c163392729dddf789bd2b9aaa7afa0e7d91",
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
                        "00708c61157097d06c8314f4f5987be51b819574ac7cc0c331d1cbf8eab9e014cfca121220f772ee1becb8fefa40d3497a777ee4ed0158e6ff6a524f4719cb421399b95184",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 9,
            exerciseResult: {
              output: {
                tag: "TransferInstructionResult_Completed",
                value: {
                  receiverHoldingCids: [
                    "006086e70a8ac80bdac077bba2dbb08256b39cd7c378a291d23c5eb5fc10b3a961ca12122079ba6489d5a3f1ef18e86ef5633c8fe409a8bbdcf6e73d049964d7337e661145",
                  ],
                },
              },
              senderChangeCids: [
                "0080335437979c3492730732bde284141b5fdb79eebe297e489e26ad0c3d89020eca121220df113129dc69e8798a2013c9045fc675ba461560cb235d3fb283db7ee2e088f7",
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
            offset: 279,
            nodeId: 6,
            contractId:
              "003b7466119803c2aef2b821081db13ab2e5a9b1fb74a3e66b653ca627cc980cc5ca121220471cd73f67d8a601da65a6ffd94b7c163392729dddf789bd2b9aaa7afa0e7d91",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            interfaceId:
              "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
            choice: "Archive",
            choiceArgument: {},
            actingParties: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
            offset: 279,
            nodeId: 7,
            contractId:
              "0080335437979c3492730732bde284141b5fdb79eebe297e489e26ad0c3d89020eca121220df113129dc69e8798a2013c9045fc675ba461560cb235d3fb283db7ee2e088f7",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                id: "sdk-lock-s7",
              },
              owner:
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              amount: "98.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            signatories: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            observers: [],
            createdAt: "2026-12-03T14:37:04.878946Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
        {
          ExercisedEvent: {
            offset: 279,
            nodeId: 8,
            contractId:
              "00708c61157097d06c8314f4f5987be51b819574ac7cc0c331d1cbf8eab9e014cfca121220f772ee1becb8fefa40d3497a777ee4ed0158e6ff6a524f4719cb421399b95184",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
            interfaceId: null,
            choice: "TransferPreapproval_Receive",
            choiceArgument: {
              receiver:
                "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              amount: "1.5000000000",
              expectedInstrumentId: {
                admin:
                  "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                id: "sdk-lock-s7",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 9,
            exerciseResult:
              "006086e70a8ac80bdac077bba2dbb08256b39cd7c378a291d23c5eb5fc10b3a961ca12122079ba6489d5a3f1ef18e86ef5633c8fe409a8bbdcf6e73d049964d7337e661145",
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 279,
            nodeId: 9,
            contractId:
              "006086e70a8ac80bdac077bba2dbb08256b39cd7c378a291d23c5eb5fc10b3a961ca12122079ba6489d5a3f1ef18e86ef5633c8fe409a8bbdcf6e73d049964d7337e661145",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                id: "sdk-lock-s7",
              },
              owner:
                "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              amount: "1.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            signatories: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            observers: [],
            createdAt: "2026-12-03T14:37:04.878946Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 279,
            nodeId: 11,
            contractId:
              "00a7327a42937d33194e22b4bdd285656715ac5985029c08d989764f9c2db7c5cfca12122054ac0c90123c2ace7032f153073c8823a80e1a665911eb855015ed867a48a5df",
            templateId:
              "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Ledger:LockedLedger",
            interfaceId: null,
            choice: "Credit",
            choiceArgument: {
              amount: "1.5000000000",
              newCustodyHoldingCids: [
                "006086e70a8ac80bdac077bba2dbb08256b39cd7c378a291d23c5eb5fc10b3a961ca12122079ba6489d5a3f1ef18e86ef5633c8fe409a8bbdcf6e73d049964d7337e661145",
              ],
            },
            actingParties: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 12,
            exerciseResult:
              "00a5646e88e4d21d86e827e7f37c19d7537ec4093cb958e7e80af37b72269c7997ca1212202c6671f0eada113409efbe217d66d6d7620ee809bc2853607e2a91ce39c9072d",
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 279,
            nodeId: 12,
            contractId:
              "00a5646e88e4d21d86e827e7f37c19d7537ec4093cb958e7e80af37b72269c7997ca1212202c6671f0eada113409efbe217d66d6d7620ee809bc2853607e2a91ce39c9072d",
            templateId:
              "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Ledger:LockedLedger",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              admin:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2",
              },
              balance: "1.5000000000",
              custodyHoldingCids: [
                "006086e70a8ac80bdac077bba2dbb08256b39cd7c378a291d23c5eb5fc10b3a961ca12122079ba6489d5a3f1ef18e86ef5633c8fe409a8bbdcf6e73d049964d7337e661145",
              ],
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            signatories: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            observers: [],
            createdAt: "2026-12-03T14:37:04.878946Z",
            packageName: "ntt",
            representativePackageId:
              "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 279,
            nodeId: 13,
            contractId:
              "0045f9f0d03be5f59fbd6da4a3114a4f075cb29b6a2ce9bfc1723cef012192e5bdca121220bb9b624e439018bc7e60a87ef8bcdf242699669ff0df580fcd6974c68060b361",
            templateId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:Emitter",
            interfaceId: null,
            choice: "PublishMessage",
            choiceArgument: {
              nonce: "7",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff103b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002e51ff33d0f3e2ddf12505918b2eb380475ae2e4a959669a7ab6fc89f2cab0164004f994e5454080000000008f0d18063bf40e242bcf01a6474c411644a177aaaabfe5875720f9774e65e4e58fbe39b00000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
              consistencyLevel: "0",
              coreStateCid:
                "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
              payer:
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            },
            actingParties: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 16,
            exerciseResult: {
              _1: "0096c75cf6d82e6b48c206f00e97292545b1e51eb2cc8075f145561aa56b67fda6ca121220b3789d1f659cb2664c2da82741582aaaf34285e51e7471586e9ac0070e5fcc56",
              _2: {
                registrar:
                  "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                owner:
                  "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                emitterId: "1",
                sequence: "2",
                nonce: "7",
                consistencyLevel: "0",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff103b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002e51ff33d0f3e2ddf12505918b2eb380475ae2e4a959669a7ab6fc89f2cab0164004f994e5454080000000008f0d18063bf40e242bcf01a6474c411644a177aaaabfe5875720f9774e65e4e58fbe39b00000000000000000000000000000000000000000000000000000000000000aa00020000",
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
            offset: 279,
            nodeId: 14,
            contractId:
              "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
            templateId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            },
            actingParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 14,
            exerciseResult:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 279,
            nodeId: 15,
            contractId:
              "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
            templateId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "ChargeMessageFee",
            choiceArgument: {
              payer:
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            },
            actingParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 15,
            exerciseResult:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 279,
            nodeId: 16,
            contractId:
              "0096c75cf6d82e6b48c206f00e97292545b1e51eb2cc8075f145561aa56b67fda6ca121220b3789d1f659cb2664c2da82741582aaaf34285e51e7471586e9ac0070e5fcc56",
            templateId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:Emitter",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              owner:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              emitterId: "1",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "30de8123cb3aa57ceba7b5517b3bfff50ddf11e721806d1fcb25e6b92741d936",
              },
              sequence: "3",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            signatories: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            observers: [],
            createdAt: "2026-12-03T14:37:04.878946Z",
            packageName: "wormhole-core",
            representativePackageId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16",
            acsDelta: false,
          },
        },
      ],
      offset: 279,
      synchronizerId:
        "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
      traceContext: {
        traceparent: "00-f2d6f02eb5829f3794bb53da3d777fed-ac1e23e123892346-03",
        tracestate: null,
      },
      recordTime: "2026-12-03T14:37:04.898173Z",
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
              "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00f78c7715b4293e22f3df6ff48d7550fdf2e602f32190309a60418918b657d7e9ca1212208f348ce20a5ce5350ad10024d2aa027de85a86adfa6a426c79651d47beec6d51",
            choice: "Mint",
            choiceArgument: {
              executor:
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              coreStateCid:
                "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
              replayNodeCid:
                "00dca846e3b1bbc5e91e05696fee0d8e47291337bf5b3947c13d6d6620b8e2cb28ca121220ad69f0de168b563d6d5e2cb7d5c7e90341ba2ed933dbb509f2c8b771ac588eed",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "0100000000010073769fcca3c8a7357c6fe479f4742642dcb51eec07e5fdd739e725006a26fa9a438fec8ed47b4bbe005e5cb3c3332c80a03dafd7d22f6f28155799871e1408fb016b117e8a000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661bbb11a3725c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb0091000000000000000000000000000000000000000000000000000661bbb11a372500000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dde51ff33d0f3e2ddf12505918b2eb380475ae2e4a959669a7ab6fc89f2cab0164004b0000",
              },
              recipient:
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              depositPreapprovalCid:
                "00141189fd2119924bc3cf165f3248174495756ae59770d43f3cc0de6f80f21963ca1212202763e17e6db69fa2b2e5806d4ca999861543aa629bc5f1737e1aa4bfaff365b0",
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
        "ntt-private-redeem-65cf3fc9f86a4ac571aaf8d80c7875bbd80ec590b53a552fc6c7730c29764d63",
      actAs: [
        "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
      ],
      disclosedContracts: [
        {
          templateId:
            "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00f78c7715b4293e22f3df6ff48d7550fdf2e602f32190309a60418918b657d7e9ca1212208f348ce20a5ce5350ad10024d2aa027de85a86adfa6a426c79651d47beec6d51",
          createdEventBlob:
            "CgMyLjES6g0KRQD3jHcVtCk+IvPfb/SNdVD98uYC8yGQMJpgQYkYtlfX6coSEiCPNIziClzlNQrRACTSqgJ96FqGrfpqQmx5ZR1HvuxtURIDbnR0GmYKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NTZlNDdjNzQxYTUxOTVjMzY2ODVmNGI1MzEwYzYzYjE5NGE3MDQ4NWE4MGE3NzJjOWZmNzI5ZDA0MjMzNTY1YgpiCmA6XlNka0J1cm5BZG1pbi1zNy00MGI1ZjA0Yjo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmMKYTpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKYgpgOl5TZGtCdXJuQWRtaW4tczctNDBiNWYwNGI6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAODE3NTdhNDk1OTdlMWU1M2ZhYjg2N2ZiZWJiMDQyNWEzMzIyODEyZDI4YTkyMjM4MGVmYzE1YWM1ZDFhYjRiYgoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKUQpPQk13b3JtaG9sZS1udHQ6MTk3ODc1ZjEyOGE1ODQ4YzIxNmMzZTM0ODAzYzdlNjQxMmNlODE5MzY3NzRmMDkxNWU3MjdlNTcyMTkwMjE3YgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAZjc2NzMyNTExMzBjYThkY2U1MDRmZDMxMTE3MGFlYmM4ZDZlMzI4NzZhMGQ3Nzc2ODM3NDU2YjliZjQxNDdkOArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAih6Uv20geNn67s1lvRIQ0g+S1i+E8A1GPqsrbCx+UZPKEhIgsd5LiYfRyL0nsA9TxQWT1Cxe7xgwznREYeXAhmIXAVMKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNy00MGI1ZjA0Yjo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqX1Nka050dEN1c3RvZHktczctYzgxMmE3NmQ6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxOSBL8q+7YQYAQioKJgokCAESIGmmSCm3P78rKh+Dk8bhZbGdye/Qss5ReEJyRsUFFFt6EB4=",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
        {
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:CoreState",
          contractId:
            "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
          createdEventBlob:
            "CgMyLjESowkKRQD2tTQQ2z+D3nhXMFd/O1xAXZu+polOdXtqHyoXKZkiacoSEiDQ4s1RKf37tsl2aYE/hECaiCX2qrE0EmRDYsmnCNxmyBINd29ybWhvbGUtY29yZRpkCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNy00ZjFkZjAzYTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM3LTliMzk3MGJlOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgJiACpfU2RrRmVlQ3VzdG9keS1zNy05YjM5NzBiZTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5dM69r7thBgBCKgomCiQIARIgBiSN5Zm8m7TgYsr3t1jtzCt1+x9nrPTzV+JbzaJ0cwoQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
        {
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.Replay:ReplayNode",
          contractId:
            "00dca846e3b1bbc5e91e05696fee0d8e47291337bf5b3947c13d6d6620b8e2cb28ca121220ad69f0de168b563d6d5e2cb7d5c7e90341ba2ed933dbb509f2c8b771ac588eed",
          createdEventBlob:
            "CgMyLjESsAUKRQDcqEbjsbvF6R4FaW/uDY5HKRM3v1s5R8E9bWYguOLLKMoSEiCtafDeFotWPW1eLLfVx+kDQbou2TPbtQnyyLdxrFiO7RINd29ybWhvbGUtY29yZRpmCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlItECas4CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKSApGQkRudHQ6NTZlNDdjNzQxYTUxOTVjMzY2ODVmNGI1MzEwYzYzYjE5NGE3MDQ4NWE4MGE3NzJjOWZmNzI5ZDA0MjMzNTY1YgocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAAoKCghqBgoECgJiACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MTnspuuvu2EGAEIqCiYKJAgBEiCADGtc9nAblCdi1lXYThfleOMFr1om4RgqSGO+22IJGBAe",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
        {
          templateId:
            "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Deposit:DepositPreapproval",
          contractId:
            "00141189fd2119924bc3cf165f3248174495756ae59770d43f3cc0de6f80f21963ca1212202763e17e6db69fa2b2e5806d4ca999861543aa629bc5f1737e1aa4bfaff365b0",
          createdEventBlob:
            "CgMyLjES4wUKRQAUEYn9IRmSS8PPFl8ySBdElXVq5Zdw1D88wN5vgPIZY8oSEiAnY+F+bbaforLlgG1MqZmGFUOqYpvF8XN+GqS/r/NlsBIDbnR0Gm4KQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSB0RlcG9zaXQaEkRlcG9zaXRQcmVhcHByb3ZhbCKrAmqoAgpdCls6WVNka1VzZXItczctMDVlOGIxMDc6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCsYBCsMBasABCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQpRCk9CTXdvcm1ob2xlLW50dDoxOTc4NzVmMTI4YTU4NDhjMjE2YzNlMzQ4MDNjN2U2NDEyY2U4MTkzNjc3NGYwOTE1ZTcyN2U1NzIxOTAyMTdiKllTZGtVc2VyLXM3LTA1ZThiMTA3OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MTJnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MTlKaziwu2EGAEIqCiYKJAgBEiDsR9v1J5our1PMuyPMG3KO8aXRKLTIHc1wh9rLuG/4kRAe",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
          createdEventBlob:
            "CgMyLjES0wMKRQCKHpS/bSB42fruzWW9EhDSD5LWL4TwDUY+qytsLH5Rk8oSEiCx3kuJh9HIvSewD1PFBZPULF7vGDDOdERh5cCGYhcBUxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5/nbZr7thBgBCKgomCiQIARIg7j8BSihbMIRd7SbI9m4KYxnmpYUPr0cWzkfdwHo7igMQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
      ],
      synchronizerId:
        "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
      packageIdSelectionPreference: [
        "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca",
      ],
    },
    flowUrl:
      "/v1/flows/mint?manager=81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb&digest=65cf3fc9f86a4ac571aaf8d80c7875bbd80ec590b53a552fc6c7730c29764d63&recipient=SdkUser-s7-05e8b107%3A%3A1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
    flow: {
      flow: "mint",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00f78c7715b4293e22f3df6ff48d7550fdf2e602f32190309a60418918b657d7e9ca1212208f348ce20a5ce5350ad10024d2aa027de85a86adfa6a426c79651d47beec6d51",
          createdEventBlob:
            "CgMyLjES6g0KRQD3jHcVtCk+IvPfb/SNdVD98uYC8yGQMJpgQYkYtlfX6coSEiCPNIziClzlNQrRACTSqgJ96FqGrfpqQmx5ZR1HvuxtURIDbnR0GmYKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NTZlNDdjNzQxYTUxOTVjMzY2ODVmNGI1MzEwYzYzYjE5NGE3MDQ4NWE4MGE3NzJjOWZmNzI5ZDA0MjMzNTY1YgpiCmA6XlNka0J1cm5BZG1pbi1zNy00MGI1ZjA0Yjo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmMKYTpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKYgpgOl5TZGtCdXJuQWRtaW4tczctNDBiNWYwNGI6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAODE3NTdhNDk1OTdlMWU1M2ZhYjg2N2ZiZWJiMDQyNWEzMzIyODEyZDI4YTkyMjM4MGVmYzE1YWM1ZDFhYjRiYgoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKUQpPQk13b3JtaG9sZS1udHQ6MTk3ODc1ZjEyOGE1ODQ4YzIxNmMzZTM0ODAzYzdlNjQxMmNlODE5MzY3NzRmMDkxNWU3MjdlNTcyMTkwMjE3YgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAZjc2NzMyNTExMzBjYThkY2U1MDRmZDMxMTE3MGFlYmM4ZDZlMzI4NzZhMGQ3Nzc2ODM3NDU2YjliZjQxNDdkOArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAih6Uv20geNn67s1lvRIQ0g+S1i+E8A1GPqsrbCx+UZPKEhIgsd5LiYfRyL0nsA9TxQWT1Cxe7xgwznREYeXAhmIXAVMKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNy00MGI1ZjA0Yjo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqX1Nka050dEN1c3RvZHktczctYzgxMmE3NmQ6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxOSBL8q+7YQYAQioKJgokCAESIGmmSCm3P78rKh+Dk8bhZbGdye/Qss5ReEJyRsUFFFt6EB4=",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            namespace:
              "ntt:56e47c741a5195c36685f4b5310c63b194a70485a80a772c9ff729d04233565b",
            admin:
              "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            nttCustody:
              "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            reserveCustodian:
              "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            chainId: "75",
            managerId: "0",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb",
            },
            transceiverEmitterId: "0",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
            },
            tokenConfig: "BurnMint",
            tokenDecimals: "8",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "f7673251130ca8dce504fd311170aebc8d6e32876a0d7776837456b9bf4147d8",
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
                "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
            },
            paused: false,
            configEpoch: "1",
          },
        },
        {
          role: "CoreState",
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:CoreState",
          contractId:
            "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
          createdEventBlob:
            "CgMyLjESowkKRQD2tTQQ2z+D3nhXMFd/O1xAXZu+polOdXtqHyoXKZkiacoSEiDQ4s1RKf37tsl2aYE/hECaiCX2qrE0EmRDYsmnCNxmyBINd29ybWhvbGUtY29yZRpkCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNy00ZjFkZjAzYTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM3LTliMzk3MGJlOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgJiACpfU2RrRmVlQ3VzdG9keS1zNy05YjM5NzBiZTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5dM69r7thBgBCKgomCiQIARIgBiSN5Zm8m7TgYsr3t1jtzCt1+x9nrPTzV+JbzaJ0cwoQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
                "SdkFeeInstrumentAdmin-s7-4f1df03a::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s7-9b3970be::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            consumedGovernance: [],
          },
        },
        {
          role: "covering ReplayNode",
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.Replay:ReplayNode",
          contractId:
            "00dca846e3b1bbc5e91e05696fee0d8e47291337bf5b3947c13d6d6620b8e2cb28ca121220ad69f0de168b563d6d5e2cb7d5c7e90341ba2ed933dbb509f2c8b771ac588eed",
          createdEventBlob:
            "CgMyLjESsAUKRQDcqEbjsbvF6R4FaW/uDY5HKRM3v1s5R8E9bWYguOLLKMoSEiCtafDeFotWPW1eLLfVx+kDQbou2TPbtQnyyLdxrFiO7RINd29ybWhvbGUtY29yZRpmCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlItECas4CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKSApGQkRudHQ6NTZlNDdjNzQxYTUxOTVjMzY2ODVmNGI1MzEwYzYzYjE5NGE3MDQ4NWE4MGE3NzJjOWZmNzI5ZDA0MjMzNTY1YgocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAAoKCghqBgoECgJiACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MTnspuuvu2EGAEIqCiYKJAgBEiCADGtc9nAblCdi1lXYThfleOMFr1om4RgqSGO+22IJGBAe",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            consumer:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            namespace:
              "ntt:56e47c741a5195c36685f4b5310c63b194a70485a80a772c9ff729d04233565b",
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
            "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Deposit:DepositPreapproval",
          contractId:
            "00141189fd2119924bc3cf165f3248174495756ae59770d43f3cc0de6f80f21963ca1212202763e17e6db69fa2b2e5806d4ca999861543aa629bc5f1737e1aa4bfaff365b0",
          createdEventBlob:
            "CgMyLjES4wUKRQAUEYn9IRmSS8PPFl8ySBdElXVq5Zdw1D88wN5vgPIZY8oSEiAnY+F+bbaforLlgG1MqZmGFUOqYpvF8XN+GqS/r/NlsBIDbnR0Gm4KQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSB0RlcG9zaXQaEkRlcG9zaXRQcmVhcHByb3ZhbCKrAmqoAgpdCls6WVNka1VzZXItczctMDVlOGIxMDc6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCsYBCsMBasABCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQpRCk9CTXdvcm1ob2xlLW50dDoxOTc4NzVmMTI4YTU4NDhjMjE2YzNlMzQ4MDNjN2U2NDEyY2U4MTkzNjc3NGYwOTE1ZTcyN2U1NzIxOTAyMTdiKllTZGtVc2VyLXM3LTA1ZThiMTA3OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MTJnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MTlKaziwu2EGAEIqCiYKJAgBEiDsR9v1J5our1PMuyPMG3KO8aXRKLTIHc1wh9rLuG/4kRAe",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            owner:
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
            },
          },
        },
        {
          role: "committed canonical CoinFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
          createdEventBlob:
            "CgMyLjES0wMKRQCKHpS/bSB42fruzWW9EhDSD5LWL4TwDUY+qytsLH5Rk8oSEiCx3kuJh9HIvSewD1PFBZPULF7vGDDOdERh5cCGYhcBUxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5/nbZr7thBgBCKgomCiQIARIg7j8BSihbMIRd7SbI9m4KYxnmpYUPr0cWzkfdwHo7igMQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "0c4e64e31c274d23f95cb6a49afa3cf46f68ac19919bbac461bedf595d1a7463",
          contractId:
            "000ab0942989923ba93360640fbe1f491651c806653ece864c2a44e4ce42321d3dca1212200fe3308af087bfd1b57f70b8928c1126f6066a98b455eb6387722ef9eee4916b",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "sdk-owned-s7",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
            "3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2",
          contractId:
            "002cc8e8647d84a3dd4cf55e184a72a0e3d5bdaf8557eb6f92ba2db3635187ea0eca121220a1d1b0d4aff2de55e337d4b9b5f8a1d2118ae6cf088a68ce290a4d24813d622b",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "sdk-lock-s7",
          },
          reserveCustodian:
            "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
            "81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb",
          contractId:
            "00f78c7715b4293e22f3df6ff48d7550fdf2e602f32190309a60418918b657d7e9ca1212208f348ce20a5ce5350ad10024d2aa027de85a86adfa6a426c79651d47beec6d51",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
          },
          reserveCustodian:
            "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
    holdings: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 268,
              nodeId: 1,
              contractId:
                "003b7466119803c2aef2b821081db13ab2e5a9b1fb74a3e66b653ca627cc980cc5ca121220471cd73f67d8a601da65a6ffd94b7c163392729dddf789bd2b9aaa7afa0e7d91",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                  id: "sdk-lock-s7",
                },
                owner:
                  "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
                      "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                      id: "sdk-lock-s7",
                    },
                    amount: "100.0000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
                },
              ],
              witnessParties: [
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              signatories: [
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              observers: [],
              createdAt: "2026-12-03T14:36:43.890390Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI+wISBAwBiuM=",
      },
    ],
    transaction: {
      updateId:
        "12200bad6a1a19a94d07b869738a8095503751900cc3c1625313d639da3b9bc85096",
      commandId:
        "ntt-private-redeem-65cf3fc9f86a4ac571aaf8d80c7875bbd80ec590b53a552fc6c7730c29764d63",
      workflowId: "",
      effectiveAt: "2026-12-03T14:36:58.373798Z",
      events: [
        {
          ExercisedEvent: {
            offset: 272,
            nodeId: 0,
            contractId:
              "00f78c7715b4293e22f3df6ff48d7550fdf2e602f32190309a60418918b657d7e9ca1212208f348ce20a5ce5350ad10024d2aa027de85a86adfa6a426c79651d47beec6d51",
            templateId:
              "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Mint",
            choiceArgument: {
              executor:
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              coreStateCid:
                "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
              replayNodeCid:
                "00dca846e3b1bbc5e91e05696fee0d8e47291337bf5b3947c13d6d6620b8e2cb28ca121220ad69f0de168b563d6d5e2cb7d5c7e90341ba2ed933dbb509f2c8b771ac588eed",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "0100000000010073769fcca3c8a7357c6fe479f4742642dcb51eec07e5fdd739e725006a26fa9a438fec8ed47b4bbe005e5cb3c3332c80a03dafd7d22f6f28155799871e1408fb016b117e8a000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661bbb11a3725c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb0091000000000000000000000000000000000000000000000000000661bbb11a372500000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dde51ff33d0f3e2ddf12505918b2eb380475ae2e4a959669a7ab6fc89f2cab0164004b0000",
              },
              recipient:
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              depositPreapprovalCid:
                "00141189fd2119924bc3cf165f3248174495756ae59770d43f3cc0de6f80f21963ca1212202763e17e6db69fa2b2e5806d4ca999861543aa629bc5f1737e1aa4bfaff365b0",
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
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 9,
            exerciseResult: {
              decimals: "8",
              amount: "250000000.0000000000",
              sourceToken: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000dd",
              },
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "e51ff33d0f3e2ddf12505918b2eb380475ae2e4a959669a7ab6fc89f2cab0164",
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
            offset: 272,
            nodeId: 1,
            contractId:
              "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
            templateId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            },
            actingParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 1,
            exerciseResult:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 272,
            nodeId: 2,
            contractId:
              "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
            templateId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "VerifyAndConsumeVAA",
            choiceArgument: {
              encodedVAA: {
                tag: "EncodedVaa",
                value:
                  "0100000000010073769fcca3c8a7357c6fe479f4742642dcb51eec07e5fdd739e725006a26fa9a438fec8ed47b4bbe005e5cb3c3332c80a03dafd7d22f6f28155799871e1408fb016b117e8a000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661bbb11a3725c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb0091000000000000000000000000000000000000000000000000000661bbb11a372500000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dde51ff33d0f3e2ddf12505918b2eb380475ae2e4a959669a7ab6fc89f2cab0164004b0000",
              },
              consumer:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              namespace:
                "ntt:56e47c741a5195c36685f4b5310c63b194a70485a80a772c9ff729d04233565b",
              replayNodeCid:
                "00dca846e3b1bbc5e91e05696fee0d8e47291337bf5b3947c13d6d6620b8e2cb28ca121220ad69f0de168b563d6d5e2cb7d5c7e90341ba2ed933dbb509f2c8b771ac588eed",
            },
            actingParties: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 5,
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
                        "73769fcca3c8a7357c6fe479f4742642dcb51eec07e5fdd739e725006a26fa9a",
                    },
                    s: {
                      tag: "EcdsaSignatureS",
                      value:
                        "438fec8ed47b4bbe005e5cb3c3332c80a03dafd7d22f6f28155799871e1408fb",
                    },
                    v: "1",
                  },
                ],
                timestamp: "1796308618",
                nonce: "0",
                emitterChain: "2",
                emitterAddress: {
                  tag: "EmitterAddress",
                  value:
                    "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                },
                sequence: {
                  tag: "VaaSequence",
                  value: "000661bbb11a3725",
                },
                consistencyLevel: "200",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb0091000000000000000000000000000000000000000000000000000661bbb11a372500000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dde51ff33d0f3e2ddf12505918b2eb380475ae2e4a959669a7ab6fc89f2cab0164004b0000",
                },
                body: {
                  tag: "HexBytes",
                  value:
                    "6b117e8a000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661bbb11a3725c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb0091000000000000000000000000000000000000000000000000000661bbb11a372500000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dde51ff33d0f3e2ddf12505918b2eb380475ae2e4a959669a7ab6fc89f2cab0164004b0000",
                },
                hash: {
                  tag: "VaaDigest",
                  value:
                    "65cf3fc9f86a4ac571aaf8d80c7875bbd80ec590b53a552fc6c7730c29764d63",
                },
              },
              _2: "00ac858407033af2308e46e8e559380b1590ac4c548192c331ecdd344761c52f21ca121220745723c5ed4ac60e06b6194bed06660a6df89b7c0863fe960f2d720e91b47e60",
            },
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 272,
            nodeId: 4,
            contractId:
              "00dca846e3b1bbc5e91e05696fee0d8e47291337bf5b3947c13d6d6620b8e2cb28ca121220ad69f0de168b563d6d5e2cb7d5c7e90341ba2ed933dbb509f2c8b771ac588eed",
            templateId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.Replay:ReplayNode",
            interfaceId: null,
            choice: "ConsumeDigest",
            choiceArgument: {
              digest: {
                tag: "VaaDigest",
                value:
                  "65cf3fc9f86a4ac571aaf8d80c7875bbd80ec590b53a552fc6c7730c29764d63",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 5,
            exerciseResult:
              "00ac858407033af2308e46e8e559380b1590ac4c548192c331ecdd344761c52f21ca121220745723c5ed4ac60e06b6194bed06660a6df89b7c0863fe960f2d720e91b47e60",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 272,
            nodeId: 5,
            contractId:
              "00ac858407033af2308e46e8e559380b1590ac4c548192c331ecdd344761c52f21ca121220745723c5ed4ac60e06b6194bed06660a6df89b7c0863fe960f2d720e91b47e60",
            templateId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.Replay:ReplayNode",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              consumer:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              guardianGovernance:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              namespace:
                "ntt:56e47c741a5195c36685f4b5310c63b194a70485a80a772c9ff729d04233565b",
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
                        "65cf3fc9f86a4ac571aaf8d80c7875bbd80ec590b53a552fc6c7730c29764d63",
                    },
                    {},
                  ],
                ],
              },
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            signatories: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            observers: [],
            createdAt: "2026-12-03T14:36:58.373798Z",
            packageName: "wormhole-core",
            representativePackageId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 272,
            nodeId: 7,
            contractId:
              "00141189fd2119924bc3cf165f3248174495756ae59770d43f3cc0de6f80f21963ca1212202763e17e6db69fa2b2e5806d4ca999861543aa629bc5f1737e1aa4bfaff365b0",
            templateId:
              "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Deposit:DepositPreapproval",
            interfaceId: null,
            choice: "Deposit",
            choiceArgument: {
              amount: "2.5000000000",
              factoryCid:
                "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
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
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 9,
            exerciseResult: {},
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 272,
            nodeId: 8,
            contractId:
              "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "9cc2cbc838ef38dc2c7f34014c9c452bcf71b8e2a4f939235fc0b5d0924b185e:Splice.Api.Token.BurnMintV1:BurnMintFactory",
            choice: "BurnMintFactory_BurnMint",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
              },
              inputHoldingCids: [],
              outputs: [
                {
                  owner:
                    "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                  amount: "2.5000000000",
                  context: {
                    values: {},
                  },
                },
              ],
              extraActors: [
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 9,
            exerciseResult: {
              outputCids: [
                "002406f0c1ef3251f3b411d351a01185199275a6231dd954a82f32344da2139328ca121220d830f9a1d39eab3c7624eb72ae69d950b831fc22dcf767fc4af9129c9177e27f",
              ],
            },
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 272,
            nodeId: 9,
            contractId:
              "002406f0c1ef3251f3b411d351a01185199275a6231dd954a82f32344da2139328ca121220d830f9a1d39eab3c7624eb72ae69d950b831fc22dcf767fc4af9129c9177e27f",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
              },
              owner:
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              amount: "2.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            signatories: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            observers: [],
            createdAt: "2026-12-03T14:36:58.373798Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
      ],
      offset: 272,
      synchronizerId:
        "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
      traceContext: {
        traceparent: "00-d8de004e3ee22c1fe2e141326febcaa9-e2954d5fe43fb436-03",
        tracestate: null,
      },
      recordTime: "2026-12-03T14:36:58.399781Z",
      externalTransactionHash: null,
      paidTrafficCost: 0,
      transactionHash: null,
    },
    vaa: "0100000000010073769fcca3c8a7357c6fe479f4742642dcb51eec07e5fdd739e725006a26fa9a438fec8ed47b4bbe005e5cb3c3332c80a03dafd7d22f6f28155799871e1408fb016b117e8a000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661bbb11a3725c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb0091000000000000000000000000000000000000000000000000000661bbb11a372500000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dde51ff33d0f3e2ddf12505918b2eb380475ae2e4a959669a7ab6fc89f2cab0164004b0000",
  },
  release: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "002cc8e8647d84a3dd4cf55e184a72a0e3d5bdaf8557eb6f92ba2db3635187ea0eca121220a1d1b0d4aff2de55e337d4b9b5f8a1d2118ae6cf088a68ce290a4d24813d622b",
            choice: "Release",
            choiceArgument: {
              executor:
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              coreStateCid:
                "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
              replayNodeCid:
                "0099926fa70cab8a658f1b83a08e824276aca03292af6289c34a5b61e5a0f9243eca1212205a086dde3fcc1d5d72c0e2b545e6cb229726a1c5bd581b09f62f0d086c04567e",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "010000000001000f0b287f6d372f79568528b96f377534213c87e79f578cdc3ba810df59c64b9607b5414eb35d560b45ff9497ac1cdd86d1bf4ffaebff968c939e2982dcfc3c13016b117e91000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661bbb1851c85c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be20091000000000000000000000000000000000000000000000000000661bbb1851c8500000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dde51ff33d0f3e2ddf12505918b2eb380475ae2e4a959669a7ab6fc89f2cab0164004b0000",
              },
              recipient:
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ledgerCid:
                "00a5646e88e4d21d86e827e7f37c19d7537ec4093cb958e7e80af37b72269c7997ca1212202c6671f0eada113409efbe217d66d6d7620ee809bc2853607e2a91ce39c9072d",
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "0022ebeaece513648b20760036aa08c8cfbfd358e3f81588c43a56335017e466edca1212208ab0dd25e8de26aaa471cb434da7ab96d49be58a3f725c40f94128b9acb95a72",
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
        "ntt-private-redeem-ad7a82e2400f5f5167e9a4fa0a1de790669a5401759c25a1df464b1d5a84744a",
      actAs: [
        "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
      ],
      disclosedContracts: [
        {
          templateId:
            "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "002cc8e8647d84a3dd4cf55e184a72a0e3d5bdaf8557eb6f92ba2db3635187ea0eca121220a1d1b0d4aff2de55e337d4b9b5f8a1d2118ae6cf088a68ce290a4d24813d622b",
          createdEventBlob:
            "CgMyLjES0wwKRQAsyOhkfYSj3Uz1XhhKcqDj1b2vhVfrb5K6LbNjUYfqDsoSEiCh0bDUr/LeVeM31Lm1+KHSEYrmzwiKaM4pCk0kgT1iKxIDbnR0GmYKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6ZmYwMTI2ZTNjMDM1OTYzNzIwZGViYTljNzBjNjg4OGE0YTBmN2RlZjc5ZTAyZjQwMTc4OTRmMzA4NmZhOGE2ZgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmMKYTpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKYwphOl9TZGtOdHRDdXN0b2R5LXM3LWM4MTJhNzZkOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDNiNzRlMzgwNjYyNGQzMTMzZDM4NGY4ZWQ2MzNhMTQ0MWRhM2QzZGJkM2NiNTllMmQ3ZDRjMmVhZjAxYTliZTIKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKDwoNQgtzZGstbG9jay1zNwoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkA2M2JmNDBlMjQyYmNmMDFhNjQ3NGM0MTE2NDRhMTc3YWFhYWJmZTU4NzU3MjBmOTc3NGU2NWU0ZTU4ZmJlMzliCtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQCKHpS/bSB42fruzWW9EhDSD5LWL4TwDUY+qytsLH5Rk8oSEiCx3kuJh9HIvSewD1PFBZPULF7vGDDOdERh5cCGYhcBUwoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MSpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5D2YQsLthBgBCKgomCiQIARIgPCd32ABzHa6S0TTr7dV4/VP2oHUgFWbPaLBc/i/WVsEQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
        {
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:CoreState",
          contractId:
            "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
          createdEventBlob:
            "CgMyLjESowkKRQD2tTQQ2z+D3nhXMFd/O1xAXZu+polOdXtqHyoXKZkiacoSEiDQ4s1RKf37tsl2aYE/hECaiCX2qrE0EmRDYsmnCNxmyBINd29ybWhvbGUtY29yZRpkCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNy00ZjFkZjAzYTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM3LTliMzk3MGJlOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgJiACpfU2RrRmVlQ3VzdG9keS1zNy05YjM5NzBiZTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5dM69r7thBgBCKgomCiQIARIgBiSN5Zm8m7TgYsr3t1jtzCt1+x9nrPTzV+JbzaJ0cwoQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
        {
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.Replay:ReplayNode",
          contractId:
            "0099926fa70cab8a658f1b83a08e824276aca03292af6289c34a5b61e5a0f9243eca1212205a086dde3fcc1d5d72c0e2b545e6cb229726a1c5bd581b09f62f0d086c04567e",
          createdEventBlob:
            "CgMyLjESsAUKRQCZkm+nDKuKZY8bg6COgkJ2rKAykq9iicNKW2HloPkkPsoSEiBaCG3eP8wdXXLA4rVF5ssilyahxb1YGwn2Lw0IbARWfhINd29ybWhvbGUtY29yZRpmCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlItECas4CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKSApGQkRudHQ6ZmYwMTI2ZTNjMDM1OTYzNzIwZGViYTljNzBjNjg4OGE0YTBmN2RlZjc5ZTAyZjQwMTc4OTRmMzA4NmZhOGE2ZgocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAAoKCghqBgoECgJiACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MTk+lgWwu2EGAEIqCiYKJAgBEiCfVTWwFyTjoqHXWSj43OI9klYrKaSdqVMwy05qZLAe8BAe",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
        {
          templateId:
            "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "00a5646e88e4d21d86e827e7f37c19d7537ec4093cb958e7e80af37b72269c7997ca1212202c6671f0eada113409efbe217d66d6d7620ee809bc2853607e2a91ce39c9072d",
          createdEventBlob:
            "CgMyLjES8QUKRQClZG6I5NIdhugn5/N8GddTfsQJPLlY5+gK83tyJpx5l8oSEiAsZnHw6toRNAnvviF9ZtbXYg7oCbwoU2B+KpHOOckHLRIDbnR0GmcKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIpsDapgDCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDNiNzRlMzgwNjYyNGQzMTMzZDM4NGY4ZWQ2MzNhMTQ0MWRhM2QzZGJkM2NiNTllMmQ3ZDRjMmVhZjAxYTliZTIKEAoOMgwxLjUwMDAwMDAwMDAKTQpLWkkKR0pFAGCG5wqKyAvawHe7otuwglaznNfDeKKR0jxetfwQs6lhyhISIHm6ZInVo/HvGOhu9WM8j+QJqLvc9uc9BJlk1zN+ZhFFKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxOWItfrG7YQYAQioKJgokCAESIPES0PFxXMwHu167Bsh2BwCG02t8Rr9Bk5ISCqRMaSBfEB4=",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
          contractId:
            "006086e70a8ac80bdac077bba2dbb08256b39cd7c378a291d23c5eb5fc10b3a961ca12122079ba6489d5a3f1ef18e86ef5633c8fe409a8bbdcf6e73d049964d7337e661145",
          createdEventBlob:
            "CgMyLjESuAUKRQBghucKisgL2sB3u6LbsIJWs5zXw3iikdI8XrX8ELOpYcoSEiB5umSJ1aPx7xjobvVjPI/kCai73PbnPQSZZNczfmYRRRINdG9rZW4tY2lwMDA1NhpeCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIEQ29pbhoEQ29pbiKAAmr9AQqDAQqAAWp+CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoPCg1CC3Nkay1sb2NrLXM3CmMKYTpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKEAoOMgwxLjUwMDAwMDAwMDAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqX1Nka050dEN1c3RvZHktczctYzgxMmE3NmQ6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxOWItfrG7YQYAQioKJgokCAESIBfX9IUoKSk+rHNLg7H/FvZ8manzHReovojinLJXKOGIEB4=",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
          createdEventBlob:
            "CgMyLjES0wMKRQCKHpS/bSB42fruzWW9EhDSD5LWL4TwDUY+qytsLH5Rk8oSEiCx3kuJh9HIvSewD1PFBZPULF7vGDDOdERh5cCGYhcBUxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5/nbZr7thBgBCKgomCiQIARIg7j8BSihbMIRd7SbI9m4KYxnmpYUPr0cWzkfdwHo7igMQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "0022ebeaece513648b20760036aa08c8cfbfd358e3f81588c43a56335017e466edca1212208ab0dd25e8de26aaa471cb434da7ab96d49be58a3f725c40f94128b9acb95a72",
          createdEventBlob:
            "CgMyLjESsQUKRQAi6+rs5RNkiyB2ADaqCMjPv9NY4/gViMQ6VjNQF+Rm7coSEiCKsN0l6N4mqqRxy0NNp6uW1Jvlij9yXED5QSi5rLlachINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIugBauUBCl0KWzpZU2RrVXNlci1zNy0wNWU4YjEwNzo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKDwoNQgtzZGstbG9jay1zNypZU2RrVXNlci1zNy0wNWU4YjEwNzo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5RhEzsLthBgBCKgomCiQIARIg4DEjd2XHbNEtg7JAZBAg4Lo+CT9jtpe2NibRxWhFlkAQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
      ],
      synchronizerId:
        "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
      packageIdSelectionPreference: [
        "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca",
      ],
    },
    flowUrl:
      "/v1/flows/release?manager=3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2&digest=ad7a82e2400f5f5167e9a4fa0a1de790669a5401759c25a1df464b1d5a84744a&recipient=SdkUser-s7-05e8b107%3A%3A1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
    flow: {
      flow: "release",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "002cc8e8647d84a3dd4cf55e184a72a0e3d5bdaf8557eb6f92ba2db3635187ea0eca121220a1d1b0d4aff2de55e337d4b9b5f8a1d2118ae6cf088a68ce290a4d24813d622b",
          createdEventBlob:
            "CgMyLjES0wwKRQAsyOhkfYSj3Uz1XhhKcqDj1b2vhVfrb5K6LbNjUYfqDsoSEiCh0bDUr/LeVeM31Lm1+KHSEYrmzwiKaM4pCk0kgT1iKxIDbnR0GmYKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6ZmYwMTI2ZTNjMDM1OTYzNzIwZGViYTljNzBjNjg4OGE0YTBmN2RlZjc5ZTAyZjQwMTc4OTRmMzA4NmZhOGE2ZgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmMKYTpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKYwphOl9TZGtOdHRDdXN0b2R5LXM3LWM4MTJhNzZkOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDNiNzRlMzgwNjYyNGQzMTMzZDM4NGY4ZWQ2MzNhMTQ0MWRhM2QzZGJkM2NiNTllMmQ3ZDRjMmVhZjAxYTliZTIKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKDwoNQgtzZGstbG9jay1zNwoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkA2M2JmNDBlMjQyYmNmMDFhNjQ3NGM0MTE2NDRhMTc3YWFhYWJmZTU4NzU3MjBmOTc3NGU2NWU0ZTU4ZmJlMzliCtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQCKHpS/bSB42fruzWW9EhDSD5LWL4TwDUY+qytsLH5Rk8oSEiCx3kuJh9HIvSewD1PFBZPULF7vGDDOdERh5cCGYhcBUwoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MSpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5D2YQsLthBgBCKgomCiQIARIgPCd32ABzHa6S0TTr7dV4/VP2oHUgFWbPaLBc/i/WVsEQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            namespace:
              "ntt:ff0126e3c035963720deba9c70c6888a4a0f7def79e02f4017894f3086fa8a6f",
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            nttCustody:
              "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            reserveCustodian:
              "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            chainId: "75",
            managerId: "1",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2",
            },
            transceiverEmitterId: "1",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              id: "sdk-lock-s7",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "63bf40e242bcf01a6474c411644a177aaaabfe5875720f9774e65e4e58fbe39b",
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
                "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
            },
            paused: false,
            configEpoch: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:CoreState",
          contractId:
            "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
          createdEventBlob:
            "CgMyLjESowkKRQD2tTQQ2z+D3nhXMFd/O1xAXZu+polOdXtqHyoXKZkiacoSEiDQ4s1RKf37tsl2aYE/hECaiCX2qrE0EmRDYsmnCNxmyBINd29ybWhvbGUtY29yZRpkCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNy00ZjFkZjAzYTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM3LTliMzk3MGJlOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgJiACpfU2RrRmVlQ3VzdG9keS1zNy05YjM5NzBiZTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5dM69r7thBgBCKgomCiQIARIgBiSN5Zm8m7TgYsr3t1jtzCt1+x9nrPTzV+JbzaJ0cwoQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
                "SdkFeeInstrumentAdmin-s7-4f1df03a::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s7-9b3970be::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            consumedGovernance: [],
          },
        },
        {
          role: "covering ReplayNode",
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.Replay:ReplayNode",
          contractId:
            "0099926fa70cab8a658f1b83a08e824276aca03292af6289c34a5b61e5a0f9243eca1212205a086dde3fcc1d5d72c0e2b545e6cb229726a1c5bd581b09f62f0d086c04567e",
          createdEventBlob:
            "CgMyLjESsAUKRQCZkm+nDKuKZY8bg6COgkJ2rKAykq9iicNKW2HloPkkPsoSEiBaCG3eP8wdXXLA4rVF5ssilyahxb1YGwn2Lw0IbARWfhINd29ybWhvbGUtY29yZRpmCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlItECas4CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKSApGQkRudHQ6ZmYwMTI2ZTNjMDM1OTYzNzIwZGViYTljNzBjNjg4OGE0YTBmN2RlZjc5ZTAyZjQwMTc4OTRmMzA4NmZhOGE2ZgocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAAoKCghqBgoECgJiACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MTk+lgWwu2EGAEIqCiYKJAgBEiCfVTWwFyTjoqHXWSj43OI9klYrKaSdqVMwy05qZLAe8BAe",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            consumer:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            namespace:
              "ntt:ff0126e3c035963720deba9c70c6888a4a0f7def79e02f4017894f3086fa8a6f",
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
            "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "00a5646e88e4d21d86e827e7f37c19d7537ec4093cb958e7e80af37b72269c7997ca1212202c6671f0eada113409efbe217d66d6d7620ee809bc2853607e2a91ce39c9072d",
          createdEventBlob:
            "CgMyLjES8QUKRQClZG6I5NIdhugn5/N8GddTfsQJPLlY5+gK83tyJpx5l8oSEiAsZnHw6toRNAnvviF9ZtbXYg7oCbwoU2B+KpHOOckHLRIDbnR0GmcKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIpsDapgDCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDNiNzRlMzgwNjYyNGQzMTMzZDM4NGY4ZWQ2MzNhMTQ0MWRhM2QzZGJkM2NiNTllMmQ3ZDRjMmVhZjAxYTliZTIKEAoOMgwxLjUwMDAwMDAwMDAKTQpLWkkKR0pFAGCG5wqKyAvawHe7otuwglaznNfDeKKR0jxetfwQs6lhyhISIHm6ZInVo/HvGOhu9WM8j+QJqLvc9uc9BJlk1zN+ZhFFKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxOWItfrG7YQYAQioKJgokCAESIPES0PFxXMwHu167Bsh2BwCG02t8Rr9Bk5ISCqRMaSBfEB4=",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2",
            },
            balance: "1.5000000000",
            custodyHoldingCids: [
              "006086e70a8ac80bdac077bba2dbb08256b39cd7c378a291d23c5eb5fc10b3a961ca12122079ba6489d5a3f1ef18e86ef5633c8fe409a8bbdcf6e73d049964d7337e661145",
            ],
          },
        },
        {
          role: "tracked custody Holding 0",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
          contractId:
            "006086e70a8ac80bdac077bba2dbb08256b39cd7c378a291d23c5eb5fc10b3a961ca12122079ba6489d5a3f1ef18e86ef5633c8fe409a8bbdcf6e73d049964d7337e661145",
          createdEventBlob:
            "CgMyLjESuAUKRQBghucKisgL2sB3u6LbsIJWs5zXw3iikdI8XrX8ELOpYcoSEiB5umSJ1aPx7xjobvVjPI/kCai73PbnPQSZZNczfmYRRRINdG9rZW4tY2lwMDA1NhpeCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIEQ29pbhoEQ29pbiKAAmr9AQqDAQqAAWp+CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoPCg1CC3Nkay1sb2NrLXM3CmMKYTpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKEAoOMgwxLjUwMDAwMDAwMDAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqX1Nka050dEN1c3RvZHktczctYzgxMmE3NmQ6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxOWItfrG7YQYAQioKJgokCAESIBfX9IUoKSk+rHNLg7H/FvZ8manzHReovojinLJXKOGIEB4=",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              id: "sdk-lock-s7",
            },
            owner:
              "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            amount: "1.5000000000",
          },
        },
        {
          role: "committed TransferFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
          createdEventBlob:
            "CgMyLjES0wMKRQCKHpS/bSB42fruzWW9EhDSD5LWL4TwDUY+qytsLH5Rk8oSEiCx3kuJh9HIvSewD1PFBZPULF7vGDDOdERh5cCGYhcBUxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5/nbZr7thBgBCKgomCiQIARIg7j8BSihbMIRd7SbI9m4KYxnmpYUPr0cWzkfdwHo7igMQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          },
        },
        {
          role: "recipient TransferPreapproval",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "0022ebeaece513648b20760036aa08c8cfbfd358e3f81588c43a56335017e466edca1212208ab0dd25e8de26aaa471cb434da7ab96d49be58a3f725c40f94128b9acb95a72",
          createdEventBlob:
            "CgMyLjESsQUKRQAi6+rs5RNkiyB2ADaqCMjPv9NY4/gViMQ6VjNQF+Rm7coSEiCKsN0l6N4mqqRxy0NNp6uW1Jvlij9yXED5QSi5rLlachINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIugBauUBCl0KWzpZU2RrVXNlci1zNy0wNWU4YjEwNzo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKDwoNQgtzZGstbG9jay1zNypZU2RrVXNlci1zNy0wNWU4YjEwNzo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5RhEzsLthBgBCKgomCiQIARIg4DEjd2XHbNEtg7JAZBAg4Lo+CT9jtpe2NibRxWhFlkAQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            owner:
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              id: "sdk-lock-s7",
            },
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "0c4e64e31c274d23f95cb6a49afa3cf46f68ac19919bbac461bedf595d1a7463",
          contractId:
            "000ab0942989923ba93360640fbe1f491651c806653ece864c2a44e4ce42321d3dca1212200fe3308af087bfd1b57f70b8928c1126f6066a98b455eb6387722ef9eee4916b",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "sdk-owned-s7",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
            "3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2",
          contractId:
            "002cc8e8647d84a3dd4cf55e184a72a0e3d5bdaf8557eb6f92ba2db3635187ea0eca121220a1d1b0d4aff2de55e337d4b9b5f8a1d2118ae6cf088a68ce290a4d24813d622b",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "sdk-lock-s7",
          },
          reserveCustodian:
            "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
            "81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb",
          contractId:
            "00f78c7715b4293e22f3df6ff48d7550fdf2e602f32190309a60418918b657d7e9ca1212208f348ce20a5ce5350ad10024d2aa027de85a86adfa6a426c79651d47beec6d51",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
          },
          reserveCustodian:
            "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
    holdings: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 276,
              nodeId: 6,
              contractId:
                "0045b65a13e675402e964e528410e05a252108608f87047428cb9b6326e217f50aca121220935a26386ad0188e597ab9116d76548bcfb1236e73bb6e5367e6afe1f40f40ed",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                  id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
                },
                owner:
                  "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
                      "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                      id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
                    },
                    amount: "1.5000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
                },
              ],
              witnessParties: [
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              signatories: [
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              observers: [],
              createdAt: "2026-12-03T14:37:04.457466Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIiAMSBBRkd68=",
      },
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 279,
              nodeId: 7,
              contractId:
                "0080335437979c3492730732bde284141b5fdb79eebe297e489e26ad0c3d89020eca121220df113129dc69e8798a2013c9045fc675ba461560cb235d3fb283db7ee2e088f7",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                  id: "sdk-lock-s7",
                },
                owner:
                  "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                amount: "98.5000000000",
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
                      "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                      id: "sdk-lock-s7",
                    },
                    amount: "98.5000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
                },
              ],
              witnessParties: [
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              signatories: [
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              observers: [],
              createdAt: "2026-12-03T14:37:04.878946Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIkAMSBBRkd68=",
      },
    ],
    transaction: {
      updateId:
        "12202bcea6a211250818399e295b6f059037bcce95e749f0da5e42c4fa49eb6698e3",
      commandId:
        "ntt-private-redeem-ad7a82e2400f5f5167e9a4fa0a1de790669a5401759c25a1df464b1d5a84744a",
      workflowId: "",
      effectiveAt: "2026-12-03T14:37:10.916182Z",
      events: [
        {
          ExercisedEvent: {
            offset: 282,
            nodeId: 0,
            contractId:
              "002cc8e8647d84a3dd4cf55e184a72a0e3d5bdaf8557eb6f92ba2db3635187ea0eca121220a1d1b0d4aff2de55e337d4b9b5f8a1d2118ae6cf088a68ce290a4d24813d622b",
            templateId:
              "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Release",
            choiceArgument: {
              executor:
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              coreStateCid:
                "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
              replayNodeCid:
                "0099926fa70cab8a658f1b83a08e824276aca03292af6289c34a5b61e5a0f9243eca1212205a086dde3fcc1d5d72c0e2b545e6cb229726a1c5bd581b09f62f0d086c04567e",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "010000000001000f0b287f6d372f79568528b96f377534213c87e79f578cdc3ba810df59c64b9607b5414eb35d560b45ff9497ac1cdd86d1bf4ffaebff968c939e2982dcfc3c13016b117e91000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661bbb1851c85c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be20091000000000000000000000000000000000000000000000000000661bbb1851c8500000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dde51ff33d0f3e2ddf12505918b2eb380475ae2e4a959669a7ab6fc89f2cab0164004b0000",
              },
              recipient:
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ledgerCid:
                "00a5646e88e4d21d86e827e7f37c19d7537ec4093cb958e7e80af37b72269c7997ca1212202c6671f0eada113409efbe217d66d6d7620ee809bc2853607e2a91ce39c9072d",
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "0022ebeaece513648b20760036aa08c8cfbfd358e3f81588c43a56335017e466edca1212208ab0dd25e8de26aaa471cb434da7ab96d49be58a3f725c40f94128b9acb95a72",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 17,
            exerciseResult: {
              _1: "005cd711a872dc1471431a37f9f1e347790679ae7bae61e3645ee2891ba75e9aa9ca121220ec7647bcd69d3d7dc9fba4a5e72db8e08a51b8666555ff8b496558315feecc32",
              _2: {
                decimals: "8",
                amount: "50000000.0000000000",
                sourceToken: {
                  tag: "UniversalAddress",
                  value:
                    "00000000000000000000000000000000000000000000000000000000000000dd",
                },
                recipientAddress: {
                  tag: "UniversalAddress",
                  value:
                    "e51ff33d0f3e2ddf12505918b2eb380475ae2e4a959669a7ab6fc89f2cab0164",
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
            offset: 282,
            nodeId: 2,
            contractId:
              "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
            templateId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            },
            actingParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 2,
            exerciseResult:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 282,
            nodeId: 3,
            contractId:
              "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
            templateId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "VerifyAndConsumeVAA",
            choiceArgument: {
              encodedVAA: {
                tag: "EncodedVaa",
                value:
                  "010000000001000f0b287f6d372f79568528b96f377534213c87e79f578cdc3ba810df59c64b9607b5414eb35d560b45ff9497ac1cdd86d1bf4ffaebff968c939e2982dcfc3c13016b117e91000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661bbb1851c85c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be20091000000000000000000000000000000000000000000000000000661bbb1851c8500000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dde51ff33d0f3e2ddf12505918b2eb380475ae2e4a959669a7ab6fc89f2cab0164004b0000",
              },
              consumer:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              namespace:
                "ntt:ff0126e3c035963720deba9c70c6888a4a0f7def79e02f4017894f3086fa8a6f",
              replayNodeCid:
                "0099926fa70cab8a658f1b83a08e824276aca03292af6289c34a5b61e5a0f9243eca1212205a086dde3fcc1d5d72c0e2b545e6cb229726a1c5bd581b09f62f0d086c04567e",
            },
            actingParties: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
                        "0f0b287f6d372f79568528b96f377534213c87e79f578cdc3ba810df59c64b96",
                    },
                    s: {
                      tag: "EcdsaSignatureS",
                      value:
                        "07b5414eb35d560b45ff9497ac1cdd86d1bf4ffaebff968c939e2982dcfc3c13",
                    },
                    v: "1",
                  },
                ],
                timestamp: "1796308625",
                nonce: "0",
                emitterChain: "2",
                emitterAddress: {
                  tag: "EmitterAddress",
                  value:
                    "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                },
                sequence: {
                  tag: "VaaSequence",
                  value: "000661bbb1851c85",
                },
                consistencyLevel: "200",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be20091000000000000000000000000000000000000000000000000000661bbb1851c8500000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dde51ff33d0f3e2ddf12505918b2eb380475ae2e4a959669a7ab6fc89f2cab0164004b0000",
                },
                body: {
                  tag: "HexBytes",
                  value:
                    "6b117e91000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661bbb1851c85c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be20091000000000000000000000000000000000000000000000000000661bbb1851c8500000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dde51ff33d0f3e2ddf12505918b2eb380475ae2e4a959669a7ab6fc89f2cab0164004b0000",
                },
                hash: {
                  tag: "VaaDigest",
                  value:
                    "ad7a82e2400f5f5167e9a4fa0a1de790669a5401759c25a1df464b1d5a84744a",
                },
              },
              _2: "00b2f1eedfde7e13efe5e02e0eb8948f1cf22949c5e76acde7cd60b190b4f231e5ca12122032c62aef38d37cfda17b6797e87667d4fd850ca7bd3cf0503dc9b1334be3e1b0",
            },
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 282,
            nodeId: 5,
            contractId:
              "0099926fa70cab8a658f1b83a08e824276aca03292af6289c34a5b61e5a0f9243eca1212205a086dde3fcc1d5d72c0e2b545e6cb229726a1c5bd581b09f62f0d086c04567e",
            templateId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.Replay:ReplayNode",
            interfaceId: null,
            choice: "ConsumeDigest",
            choiceArgument: {
              digest: {
                tag: "VaaDigest",
                value:
                  "ad7a82e2400f5f5167e9a4fa0a1de790669a5401759c25a1df464b1d5a84744a",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 6,
            exerciseResult:
              "00b2f1eedfde7e13efe5e02e0eb8948f1cf22949c5e76acde7cd60b190b4f231e5ca12122032c62aef38d37cfda17b6797e87667d4fd850ca7bd3cf0503dc9b1334be3e1b0",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 282,
            nodeId: 6,
            contractId:
              "00b2f1eedfde7e13efe5e02e0eb8948f1cf22949c5e76acde7cd60b190b4f231e5ca12122032c62aef38d37cfda17b6797e87667d4fd850ca7bd3cf0503dc9b1334be3e1b0",
            templateId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.Replay:ReplayNode",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              consumer:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              guardianGovernance:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              namespace:
                "ntt:ff0126e3c035963720deba9c70c6888a4a0f7def79e02f4017894f3086fa8a6f",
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
                        "ad7a82e2400f5f5167e9a4fa0a1de790669a5401759c25a1df464b1d5a84744a",
                    },
                    {},
                  ],
                ],
              },
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            signatories: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            observers: [],
            createdAt: "2026-12-03T14:37:10.916182Z",
            packageName: "wormhole-core",
            representativePackageId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 282,
            nodeId: 9,
            contractId:
              "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "55ba4deb0ad4662c4168b39859738a0e91388d252286480c7331b3f71a517281:Splice.Api.Token.TransferInstructionV1:TransferFactory",
            choice: "TransferFactory_Transfer",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              transfer: {
                sender:
                  "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                receiver:
                  "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                amount: "0.5000000000",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                  id: "sdk-lock-s7",
                },
                requestedAt: "2026-12-03T14:37:10.916182Z",
                executeBefore: "2026-12-04T14:37:10.916182Z",
                inputHoldingCids: [
                  "006086e70a8ac80bdac077bba2dbb08256b39cd7c378a291d23c5eb5fc10b3a961ca12122079ba6489d5a3f1ef18e86ef5633c8fe409a8bbdcf6e73d049964d7337e661145",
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
                        "0022ebeaece513648b20760036aa08c8cfbfd358e3f81588c43a56335017e466edca1212208ab0dd25e8de26aaa471cb434da7ab96d49be58a3f725c40f94128b9acb95a72",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 14,
            exerciseResult: {
              output: {
                tag: "TransferInstructionResult_Completed",
                value: {
                  receiverHoldingCids: [
                    "00e6e3328bd31b57642e644d62394b3fce094f00381ca4cc6590344c90da171256ca1212204a4b9debdbde717292e3491b460bedcf3f85ba616a0293a051ed9268b500f1bc",
                  ],
                },
              },
              senderChangeCids: [
                "002c0a17b2b4598921a15bffaabd2559f4ddb9297e451edf0100fb21b31be0e0ddca1212202aa9b9ba9feb432191453b3c139a4b9978f293aaae2010ed7dad2a965240b841",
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
            offset: 282,
            nodeId: 11,
            contractId:
              "006086e70a8ac80bdac077bba2dbb08256b39cd7c378a291d23c5eb5fc10b3a961ca12122079ba6489d5a3f1ef18e86ef5633c8fe409a8bbdcf6e73d049964d7337e661145",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            interfaceId:
              "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
            choice: "Archive",
            choiceArgument: {},
            actingParties: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 11,
            exerciseResult: {},
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 282,
            nodeId: 12,
            contractId:
              "002c0a17b2b4598921a15bffaabd2559f4ddb9297e451edf0100fb21b31be0e0ddca1212202aa9b9ba9feb432191453b3c139a4b9978f293aaae2010ed7dad2a965240b841",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                id: "sdk-lock-s7",
              },
              owner:
                "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              amount: "1.0000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            signatories: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            observers: [],
            createdAt: "2026-12-03T14:37:10.916182Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 282,
            nodeId: 13,
            contractId:
              "0022ebeaece513648b20760036aa08c8cfbfd358e3f81588c43a56335017e466edca1212208ab0dd25e8de26aaa471cb434da7ab96d49be58a3f725c40f94128b9acb95a72",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
            interfaceId: null,
            choice: "TransferPreapproval_Receive",
            choiceArgument: {
              receiver:
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              amount: "0.5000000000",
              expectedInstrumentId: {
                admin:
                  "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                id: "sdk-lock-s7",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 14,
            exerciseResult:
              "00e6e3328bd31b57642e644d62394b3fce094f00381ca4cc6590344c90da171256ca1212204a4b9debdbde717292e3491b460bedcf3f85ba616a0293a051ed9268b500f1bc",
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 282,
            nodeId: 14,
            contractId:
              "00e6e3328bd31b57642e644d62394b3fce094f00381ca4cc6590344c90da171256ca1212204a4b9debdbde717292e3491b460bedcf3f85ba616a0293a051ed9268b500f1bc",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                id: "sdk-lock-s7",
              },
              owner:
                "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              amount: "0.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            signatories: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            observers: [],
            createdAt: "2026-12-03T14:37:10.916182Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
        {
          ExercisedEvent: {
            offset: 282,
            nodeId: 16,
            contractId:
              "00a5646e88e4d21d86e827e7f37c19d7537ec4093cb958e7e80af37b72269c7997ca1212202c6671f0eada113409efbe217d66d6d7620ee809bc2853607e2a91ce39c9072d",
            templateId:
              "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Ledger:LockedLedger",
            interfaceId: null,
            choice: "Debit",
            choiceArgument: {
              amount: "0.5000000000",
              newCustodyHoldingCids: [
                "002c0a17b2b4598921a15bffaabd2559f4ddb9297e451edf0100fb21b31be0e0ddca1212202aa9b9ba9feb432191453b3c139a4b9978f293aaae2010ed7dad2a965240b841",
              ],
            },
            actingParties: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            lastDescendantNodeId: 17,
            exerciseResult:
              "005cd711a872dc1471431a37f9f1e347790679ae7bae61e3645ee2891ba75e9aa9ca121220ec7647bcd69d3d7dc9fba4a5e72db8e08a51b8666555ff8b496558315feecc32",
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 282,
            nodeId: 17,
            contractId:
              "005cd711a872dc1471431a37f9f1e347790679ae7bae61e3645ee2891ba75e9aa9ca121220ec7647bcd69d3d7dc9fba4a5e72db8e08a51b8666555ff8b496558315feecc32",
            templateId:
              "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Ledger:LockedLedger",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              admin:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2",
              },
              balance: "1.0000000000",
              custodyHoldingCids: [
                "002c0a17b2b4598921a15bffaabd2559f4ddb9297e451edf0100fb21b31be0e0ddca1212202aa9b9ba9feb432191453b3c139a4b9978f293aaae2010ed7dad2a965240b841",
              ],
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            signatories: [
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            ],
            observers: [],
            createdAt: "2026-12-03T14:37:10.916182Z",
            packageName: "ntt",
            representativePackageId:
              "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca",
            acsDelta: false,
          },
        },
      ],
      offset: 282,
      synchronizerId:
        "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
      traceContext: {
        traceparent: "00-2f0ed98fc69a79048b92afdc9ebee197-a41132e84d2fd1c6-03",
        tracestate: null,
      },
      recordTime: "2026-12-03T14:37:10.943455Z",
      externalTransactionHash: null,
      paidTrafficCost: 0,
      transactionHash: null,
    },
    vaa: "010000000001000f0b287f6d372f79568528b96f377534213c87e79f578cdc3ba810df59c64b9607b5414eb35d560b45ff9497ac1cdd86d1bf4ffaebff968c939e2982dcfc3c13016b117e91000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661bbb1851c85c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be20091000000000000000000000000000000000000000000000000000661bbb1851c8500000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dde51ff33d0f3e2ddf12505918b2eb380475ae2e4a959669a7ab6fc89f2cab0164004b0000",
  },
  releaseMissingPreapproval: {
    flow: "release",
    disclosures: [
      {
        role: "NttManager",
        templateId:
          "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
        contractId:
          "002cc8e8647d84a3dd4cf55e184a72a0e3d5bdaf8557eb6f92ba2db3635187ea0eca121220a1d1b0d4aff2de55e337d4b9b5f8a1d2118ae6cf088a68ce290a4d24813d622b",
        createdEventBlob:
          "CgMyLjES0wwKRQAsyOhkfYSj3Uz1XhhKcqDj1b2vhVfrb5K6LbNjUYfqDsoSEiCh0bDUr/LeVeM31Lm1+KHSEYrmzwiKaM4pCk0kgT1iKxIDbnR0GmYKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6ZmYwMTI2ZTNjMDM1OTYzNzIwZGViYTljNzBjNjg4OGE0YTBmN2RlZjc5ZTAyZjQwMTc4OTRmMzA4NmZhOGE2ZgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmMKYTpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKYwphOl9TZGtOdHRDdXN0b2R5LXM3LWM4MTJhNzZkOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDNiNzRlMzgwNjYyNGQzMTMzZDM4NGY4ZWQ2MzNhMTQ0MWRhM2QzZGJkM2NiNTllMmQ3ZDRjMmVhZjAxYTliZTIKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKDwoNQgtzZGstbG9jay1zNwoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkA2M2JmNDBlMjQyYmNmMDFhNjQ3NGM0MTE2NDRhMTc3YWFhYWJmZTU4NzU3MjBmOTc3NGU2NWU0ZTU4ZmJlMzliCtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQCKHpS/bSB42fruzWW9EhDSD5LWL4TwDUY+qytsLH5Rk8oSEiCx3kuJh9HIvSewD1PFBZPULF7vGDDOdERh5cCGYhcBUwoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MSpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5D2YQsLthBgBCKgomCiQIARIgPCd32ABzHa6S0TTr7dV4/VP2oHUgFWbPaLBc/i/WVsEQHg==",
        synchronizerId:
          "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        createArgument: {
          namespace:
            "ntt:ff0126e3c035963720deba9c70c6888a4a0f7def79e02f4017894f3086fa8a6f",
          admin:
            "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          guardianGovernance:
            "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          nttCustody:
            "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          reserveCustodian:
            "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          chainId: "75",
          managerId: "1",
          managerAddress: {
            tag: "NttManagerAddress",
            value:
              "3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2",
          },
          transceiverEmitterId: "1",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "sdk-lock-s7",
          },
          tokenConfig: "LockUnlock",
          tokenDecimals: "10",
          tokenAddress: {
            tag: "UniversalAddress",
            value:
              "63bf40e242bcf01a6474c411644a177aaaabfe5875720f9774e65e4e58fbe39b",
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
              "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
          },
          paused: false,
          configEpoch: "2",
        },
      },
      {
        role: "CoreState",
        templateId:
          "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:CoreState",
        contractId:
          "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
        createdEventBlob:
          "CgMyLjESowkKRQD2tTQQ2z+D3nhXMFd/O1xAXZu+polOdXtqHyoXKZkiacoSEiDQ4s1RKf37tsl2aYE/hECaiCX2qrE0EmRDYsmnCNxmyBINd29ybWhvbGUtY29yZRpkCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNy00ZjFkZjAzYTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM3LTliMzk3MGJlOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgJiACpfU2RrRmVlQ3VzdG9keS1zNy05YjM5NzBiZTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5dM69r7thBgBCKgomCiQIARIgBiSN5Zm8m7TgYsr3t1jtzCt1+x9nrPTzV+JbzaJ0cwoQHg==",
        synchronizerId:
          "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        createArgument: {
          guardianGovernance:
            "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
              "SdkFeeInstrumentAdmin-s7-4f1df03a::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "UNUSED",
          },
          feeRecipient:
            "SdkFeeCustody-s7-9b3970be::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          consumedGovernance: [],
        },
      },
      {
        role: "covering ReplayNode",
        templateId:
          "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.Replay:ReplayNode",
        contractId:
          "00b2f1eedfde7e13efe5e02e0eb8948f1cf22949c5e76acde7cd60b190b4f231e5ca12122032c62aef38d37cfda17b6797e87667d4fd850ca7bd3cf0503dc9b1334be3e1b0",
        createdEventBlob:
          "CgMyLjESkgYKRQCy8e7f3n4T7+XgLg64lI8c8ilJxedqzefNYLGQtPIx5coSEiAyxirvONN8/aF7Z5fodmfU/YUMp7088FA9ybEzS+PhsBINd29ybWhvbGUtY29yZRpmCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlIrMDarADCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKSApGQkRudHQ6ZmYwMTI2ZTNjMDM1OTYzNzIwZGViYTljNzBjNjg4OGE0YTBmN2RlZjc5ZTAyZjQwMTc4OTRmMzA4NmZhOGE2ZgocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAApsCmpqaApmCmRiYgpgClpyWAoSRGlnZXN0TmliYmxlU3VmZml4EkJCQGFkN2E4MmUyNDAwZjVmNTE2N2U5YTRmYTBhMWRlNzkwNjY5YTU0MDE3NTljMjVhMWRmNDY0YjFkNWE4NDc0NGESAgoAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxOVZM2rG7YQYAQioKJgokCAESIKSg9Gb57z1pf25FiUZXmf6/zkzefNnLHvINA1H+BLuGEB4=",
        synchronizerId:
          "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        createArgument: {
          consumer:
            "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          guardianGovernance:
            "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          namespace:
            "ntt:ff0126e3c035963720deba9c70c6888a4a0f7def79e02f4017894f3086fa8a6f",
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
                    "ad7a82e2400f5f5167e9a4fa0a1de790669a5401759c25a1df464b1d5a84744a",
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
          "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Ledger:LockedLedger",
        contractId:
          "005cd711a872dc1471431a37f9f1e347790679ae7bae61e3645ee2891ba75e9aa9ca121220ec7647bcd69d3d7dc9fba4a5e72db8e08a51b8666555ff8b496558315feecc32",
        createdEventBlob:
          "CgMyLjES8QUKRQBc1xGoctwUcUMaN/nx40d5Bnmue65h42Re4okbp16aqcoSEiDsdke81p09fcn7pKXnLbjgilG4ZmVV/4tJZVgxX+7MMhIDbnR0GmcKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIpsDapgDCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDNiNzRlMzgwNjYyNGQzMTMzZDM4NGY4ZWQ2MzNhMTQ0MWRhM2QzZGJkM2NiNTllMmQ3ZDRjMmVhZjAxYTliZTIKEAoOMgwxLjAwMDAwMDAwMDAKTQpLWkkKR0pFACwKF7K0WYkhoVv/qr0lWfTduSl+RR7fAQD7IbMb4ODdyhISICqpubqf60MhkUU7PBOaS5l48pOqriAQ7X2tKpZSQLhBKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxOVZM2rG7YQYAQioKJgokCAESINrY3NLFb6+5Ws6l3LcdQVKhULKb+J5lAmIxNusnQiATEB4=",
        synchronizerId:
          "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        createArgument: {
          guardianGovernance:
            "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          admin:
            "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          managerAddress: {
            tag: "NttManagerAddress",
            value:
              "3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2",
          },
          balance: "1.0000000000",
          custodyHoldingCids: [
            "002c0a17b2b4598921a15bffaabd2559f4ddb9297e451edf0100fb21b31be0e0ddca1212202aa9b9ba9feb432191453b3c139a4b9978f293aaae2010ed7dad2a965240b841",
          ],
        },
      },
      {
        role: "tracked custody Holding 0",
        templateId:
          "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
        contractId:
          "002c0a17b2b4598921a15bffaabd2559f4ddb9297e451edf0100fb21b31be0e0ddca1212202aa9b9ba9feb432191453b3c139a4b9978f293aaae2010ed7dad2a965240b841",
        createdEventBlob:
          "CgMyLjESuAUKRQAsCheytFmJIaFb/6q9JVn03bkpfkUe3wEA+yGzG+Dg3coSEiAqqbm6n+tDIZFFOzwTmkuZePKTqq4gEO19rSqWUkC4QRINdG9rZW4tY2lwMDA1NhpeCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIEQ29pbhoEQ29pbiKAAmr9AQqDAQqAAWp+CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoPCg1CC3Nkay1sb2NrLXM3CmMKYTpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKEAoOMgwxLjAwMDAwMDAwMDAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqX1Nka050dEN1c3RvZHktczctYzgxMmE3NmQ6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxOVZM2rG7YQYAQioKJgokCAESIFUU3HTds0QPFzivJZtywsBAVo+t43qNxdktAdtmQ0gLEB4=",
        synchronizerId:
          "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        createArgument: {
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "sdk-lock-s7",
          },
          owner:
            "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          amount: "1.0000000000",
        },
      },
      {
        role: "committed TransferFactory",
        templateId:
          "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
        contractId:
          "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
        createdEventBlob:
          "CgMyLjES0wMKRQCKHpS/bSB42fruzWW9EhDSD5LWL4TwDUY+qytsLH5Rk8oSEiCx3kuJh9HIvSewD1PFBZPULF7vGDDOdERh5cCGYhcBUxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5/nbZr7thBgBCKgomCiQIARIg7j8BSihbMIRd7SbI9m4KYxnmpYUPr0cWzkfdwHo7igMQHg==",
        synchronizerId:
          "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        createArgument: {
          admin:
            "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
      "disclosure-service: no DepositPreapproval found for recipient SdkOther-s7-2d0cd0f1::1220262da2... and this deployment's instrument",
    requestId: "61eb855c5702a10ad1494a758fbbcb2e",
  },
  staleRejection: {
    status: 404,
    body: {
      code: "CONTRACT_NOT_FOUND",
      cause:
        "Contract could not be found with id 0080335437979c3492730732bde284141b5fdb79eebe297e489e26ad0c3d89020eca121220df113129dc69e8798a2013c9045fc675ba461560cb235d3fb283db7ee2e088f7",
      correlationId: "c4d07daf-4596-4f16-987d-21be6616b551",
      traceId: "2cd379937d382507b893d7f6ef52e1f2",
      context: {
        participant: "'sandbox'",
        category: "11",
        tid: "2cd379937d382507b893d7f6ef52e1f2",
        definite_answer: "false",
        commands:
          "{readAs: [], deduplicationPeriod: {duration: 'PT168H'}, submittedAt: '2026-12-03T14:37:22.930859Z', submissionId: 'c4d07daf-4596-4f16-987d-21be6616b551', actAs: ['SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681'], commandId: 'ntt-private-send-8ff231e89d9193569f59f10e5db134ee0ad3731850e8431f4bc13ef9fda86242', userId: 'ntt-sdk-test', workflowId: }",
      },
      resources: [
        [
          "CONTRACT_ID",
          "0080335437979c3492730732bde284141b5fdb79eebe297e489e26ad0c3d89020eca121220df113129dc69e8798a2013c9045fc675ba461560cb235d3fb283db7ee2e088f7",
        ],
      ],
      errorCategory: 11,
      grpcCodeValue: 5,
      retryInfo: null,
      definiteAnswer: null,
    },
  },
  mintDuplicateError:
    '{"code":"DUPLICATE_COMMAND","cause":"Command submission already exists.","correlationId":null,"traceId":"695bdafd2c3941fe497bcb159d9c60fe","context":{"participant":"sandbox","changeId":"ChangeId(ntt-sdk-test,ntt-private-redeem-65cf3fc9f86a4ac571aaf8d80c7875bbd80ec590b53a552fc6c7730c29764d63,Set(SdkUser-s7-05e8b107::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681))","completion_offset":"272","accepted":"true","psid":"synchronizer-1::1220890caef0...::37-0","category":"10","tid":"695bdafd2c3941fe497bcb159d9c60fe","definite_answer":"true","existingSubmissionId":"Some(d3d46249-a598-40dd-86b2-d7feb5e25fa5)"},"resources":[],"errorCategory":10,"grpcCodeValue":6,"retryInfo":null,"definiteAnswer":null}',
  mintReplayError:
    '{"code":"DAML_FAILURE","cause":"Interpretation error: Error: User failure: UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed (error category 9): digest already consumed","correlationId":"54c7bdab-4b02-435a-acbb-58f33877ba9e","traceId":"03bbc8df4b0d862cbcf146a0b7501a7d","context":{"participant":"\'sandbox\'","error_id":"UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed","exercise_trace":"    in choice f70f3e6a:Wormhole.Core.Replay:ReplayNode:ConsumeDigest on contract 00ac858407 (#4)\\n    in choice f70f3e6a:Wormhole.Core.State:CoreState:VerifyAndConsumeVAA on contract 00f6b53410 (#2)\\n    in choice e12daaf1:Wormhole.Ntt.Manager:NttManager:Mint on contract 00f78c7715 (#0)\\n    in exercise command e12daaf1:Wormhole.Ntt.Manager:NttManager:Mint on contract 00f78c7715.\\n","category":"9","tid":"03bbc8df4b0d862cbcf146a0b7501a7d","definite_answer":"false","commands":"{readAs: [], deduplicationPeriod: {duration: \'PT168H\'}, submittedAt: \'2026-12-03T14:37:04.397964Z\', submissionId: \'54c7bdab-4b02-435a-acbb-58f33877ba9e\', actAs: [\'SdkOther-s7-2d0cd0f1::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681\'], commandId: \'ntt-private-redeem-65cf3fc9f86a4ac571aaf8d80c7875bbd80ec590b53a552fc6c7730c29764d63\', userId: \'ntt-sdk-test\', workflowId: }"},"resources":[],"errorCategory":9,"grpcCodeValue":9,"retryInfo":null,"definiteAnswer":null}',
  executed: {
    vaa: "01000000000100aea85553fd788c1e57825ccf9598c2c7a76b289c8e6f39ba8ef9d36ff566a0eb198c02ae4256f76b2dd6723a4c05fa7ae4156b3fad2574326e7a5a133b7e9d74006b117ea8000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661bbb2eba14dc89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb0091000000000000000000000000000000000000000000000000000661bbb2eba14d00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000005f5e10000000000000000000000000000000000000000000000000000000000000000dde51ff33d0f3e2ddf12505918b2eb380475ae2e4a959669a7ab6fc89f2cab0164004b0000",
    before: {
      flowUrl:
        "/v1/flows/set-peer?manager=81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb&digest=1fdbc601c0613e80e08a851f4f6866ef11b66b8ab9c8475e57d57b9439b66539",
      flow: {
        flow: "set-peer",
        disclosures: [
          {
            role: "NttManager",
            templateId:
              "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00f78c7715b4293e22f3df6ff48d7550fdf2e602f32190309a60418918b657d7e9ca1212208f348ce20a5ce5350ad10024d2aa027de85a86adfa6a426c79651d47beec6d51",
            createdEventBlob:
              "CgMyLjES6g0KRQD3jHcVtCk+IvPfb/SNdVD98uYC8yGQMJpgQYkYtlfX6coSEiCPNIziClzlNQrRACTSqgJ96FqGrfpqQmx5ZR1HvuxtURIDbnR0GmYKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NTZlNDdjNzQxYTUxOTVjMzY2ODVmNGI1MzEwYzYzYjE5NGE3MDQ4NWE4MGE3NzJjOWZmNzI5ZDA0MjMzNTY1YgpiCmA6XlNka0J1cm5BZG1pbi1zNy00MGI1ZjA0Yjo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmMKYTpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKYgpgOl5TZGtCdXJuQWRtaW4tczctNDBiNWYwNGI6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAODE3NTdhNDk1OTdlMWU1M2ZhYjg2N2ZiZWJiMDQyNWEzMzIyODEyZDI4YTkyMjM4MGVmYzE1YWM1ZDFhYjRiYgoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKUQpPQk13b3JtaG9sZS1udHQ6MTk3ODc1ZjEyOGE1ODQ4YzIxNmMzZTM0ODAzYzdlNjQxMmNlODE5MzY3NzRmMDkxNWU3MjdlNTcyMTkwMjE3YgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAZjc2NzMyNTExMzBjYThkY2U1MDRmZDMxMTE3MGFlYmM4ZDZlMzI4NzZhMGQ3Nzc2ODM3NDU2YjliZjQxNDdkOArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAih6Uv20geNn67s1lvRIQ0g+S1i+E8A1GPqsrbCx+UZPKEhIgsd5LiYfRyL0nsA9TxQWT1Cxe7xgwznREYeXAhmIXAVMKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNy00MGI1ZjA0Yjo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqX1Nka050dEN1c3RvZHktczctYzgxMmE3NmQ6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxOSBL8q+7YQYAQioKJgokCAESIGmmSCm3P78rKh+Dk8bhZbGdye/Qss5ReEJyRsUFFFt6EB4=",
            synchronizerId:
              "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
            createArgument: {
              namespace:
                "ntt:56e47c741a5195c36685f4b5310c63b194a70485a80a772c9ff729d04233565b",
              admin:
                "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              guardianGovernance:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              nttCustody:
                "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              reserveCustodian:
                "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              chainId: "75",
              managerId: "0",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb",
              },
              transceiverEmitterId: "0",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
              },
              tokenConfig: "BurnMint",
              tokenDecimals: "8",
              tokenAddress: {
                tag: "UniversalAddress",
                value:
                  "f7673251130ca8dce504fd311170aebc8d6e32876a0d7776837456b9bf4147d8",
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
                  "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
              },
              paused: false,
              configEpoch: "1",
            },
          },
          {
            role: "CoreState",
            templateId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:CoreState",
            contractId:
              "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
            createdEventBlob:
              "CgMyLjESowkKRQD2tTQQ2z+D3nhXMFd/O1xAXZu+polOdXtqHyoXKZkiacoSEiDQ4s1RKf37tsl2aYE/hECaiCX2qrE0EmRDYsmnCNxmyBINd29ybWhvbGUtY29yZRpkCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNy00ZjFkZjAzYTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM3LTliMzk3MGJlOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgJiACpfU2RrRmVlQ3VzdG9keS1zNy05YjM5NzBiZTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5dM69r7thBgBCKgomCiQIARIgBiSN5Zm8m7TgYsr3t1jtzCt1+x9nrPTzV+JbzaJ0cwoQHg==",
            synchronizerId:
              "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
                  "SdkFeeInstrumentAdmin-s7-4f1df03a::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                id: "UNUSED",
              },
              feeRecipient:
                "SdkFeeCustody-s7-9b3970be::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              consumedGovernance: [],
            },
          },
          {
            role: "transceiver Emitter",
            templateId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:Emitter",
            contractId:
              "00868ff3f290e4f740893c6eed7d0d4b3baa790859fecd71cb9a2ca01994624b49ca121220caea6d8f41d48c7f7e733085f353c5482b04afe086b472218894e662397e44eb",
            createdEventBlob:
              "CgMyLjESngUKRQCGj/PykOT3QIk8bu19DUs7qnkIWf7NccuaLKAZlGJLScoSEiDK6m2PQdSMf35zMIXzU8VIKwSv4Ia0ciGIlOZiOX5E6xINd29ybWhvbGUtY29yZRpiCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAYjEwNTk1YmRhODFhY2FjOWRjYmQ0MGZjMTcyZjFlYTRjYmFkMWUzMTU1NGE2NDAwYmEwMWViMzYwNjFiMzI0ZAoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MTn6vnexu2EGAEIqCiYKJAgBEiDqxUWUD8R4MOlML8DNr3hesgxdKU6eaF3PXLkEQ9LAUhAe",
            synchronizerId:
              "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              owner:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              emitterId: "0",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "b10595bda81acac9dcbd40fc172f1ea4cbad1e31554a6400ba01eb36061b324d",
              },
              sequence: "3",
            },
          },
          {
            role: "covering ReplayNode",
            templateId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.Replay:ReplayNode",
            contractId:
              "00ac858407033af2308e46e8e559380b1590ac4c548192c331ecdd344761c52f21ca121220745723c5ed4ac60e06b6194bed06660a6df89b7c0863fe960f2d720e91b47e60",
            createdEventBlob:
              "CgMyLjESkgYKRQCshYQHAzryMI5G6OVZOAsVkKxMVIGSwzHs3TRHYcUvIcoSEiB0VyPF7UrGDga2GUvtBmYKbfibfAhj/pYPLXIOkbR+YBINd29ybWhvbGUtY29yZRpmCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlIrMDarADCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKSApGQkRudHQ6NTZlNDdjNzQxYTUxOTVjMzY2ODVmNGI1MzEwYzYzYjE5NGE3MDQ4NWE4MGE3NzJjOWZmNzI5ZDA0MjMzNTY1YgocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAApsCmpqaApmCmRiYgpgClpyWAoSRGlnZXN0TmliYmxlU3VmZml4EkJCQDY1Y2YzZmM5Zjg2YTRhYzU3MWFhZjhkODBjNzg3NWJiZDgwZWM1OTBiNTNhNTUyZmM2Yzc3MzBjMjk3NjRkNjMSAgoAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxOabqGrG7YQYAQioKJgokCAESINbZGHPSr4kMChfdOBwkYdOHyi9Zmx8d43O70YTwJMVFEB4=",
            synchronizerId:
              "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
            createArgument: {
              consumer:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              guardianGovernance:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              namespace:
                "ntt:56e47c741a5195c36685f4b5310c63b194a70485a80a772c9ff729d04233565b",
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
                        "65cf3fc9f86a4ac571aaf8d80c7875bbd80ec590b53a552fc6c7730c29764d63",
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
        "/v1/flows/set-peer?manager=81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb&digest=1fdbc601c0613e80e08a851f4f6866ef11b66b8ab9c8475e57d57b9439b66539",
      flow: {
        flow: "set-peer",
        disclosures: [
          {
            role: "NttManager",
            templateId:
              "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00f78c7715b4293e22f3df6ff48d7550fdf2e602f32190309a60418918b657d7e9ca1212208f348ce20a5ce5350ad10024d2aa027de85a86adfa6a426c79651d47beec6d51",
            createdEventBlob:
              "CgMyLjES6g0KRQD3jHcVtCk+IvPfb/SNdVD98uYC8yGQMJpgQYkYtlfX6coSEiCPNIziClzlNQrRACTSqgJ96FqGrfpqQmx5ZR1HvuxtURIDbnR0GmYKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NTZlNDdjNzQxYTUxOTVjMzY2ODVmNGI1MzEwYzYzYjE5NGE3MDQ4NWE4MGE3NzJjOWZmNzI5ZDA0MjMzNTY1YgpiCmA6XlNka0J1cm5BZG1pbi1zNy00MGI1ZjA0Yjo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmMKYTpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKYgpgOl5TZGtCdXJuQWRtaW4tczctNDBiNWYwNGI6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAODE3NTdhNDk1OTdlMWU1M2ZhYjg2N2ZiZWJiMDQyNWEzMzIyODEyZDI4YTkyMjM4MGVmYzE1YWM1ZDFhYjRiYgoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKUQpPQk13b3JtaG9sZS1udHQ6MTk3ODc1ZjEyOGE1ODQ4YzIxNmMzZTM0ODAzYzdlNjQxMmNlODE5MzY3NzRmMDkxNWU3MjdlNTcyMTkwMjE3YgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAZjc2NzMyNTExMzBjYThkY2U1MDRmZDMxMTE3MGFlYmM4ZDZlMzI4NzZhMGQ3Nzc2ODM3NDU2YjliZjQxNDdkOArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAih6Uv20geNn67s1lvRIQ0g+S1i+E8A1GPqsrbCx+UZPKEhIgsd5LiYfRyL0nsA9TxQWT1Cxe7xgwznREYeXAhmIXAVMKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNy00MGI1ZjA0Yjo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqX1Nka050dEN1c3RvZHktczctYzgxMmE3NmQ6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxOSBL8q+7YQYAQioKJgokCAESIGmmSCm3P78rKh+Dk8bhZbGdye/Qss5ReEJyRsUFFFt6EB4=",
            synchronizerId:
              "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
            createArgument: {
              namespace:
                "ntt:56e47c741a5195c36685f4b5310c63b194a70485a80a772c9ff729d04233565b",
              admin:
                "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              guardianGovernance:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              nttCustody:
                "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              reserveCustodian:
                "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              chainId: "75",
              managerId: "0",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb",
              },
              transceiverEmitterId: "0",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
              },
              tokenConfig: "BurnMint",
              tokenDecimals: "8",
              tokenAddress: {
                tag: "UniversalAddress",
                value:
                  "f7673251130ca8dce504fd311170aebc8d6e32876a0d7776837456b9bf4147d8",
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
                  "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
              },
              paused: false,
              configEpoch: "1",
            },
          },
          {
            role: "CoreState",
            templateId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:CoreState",
            contractId:
              "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
            createdEventBlob:
              "CgMyLjESowkKRQD2tTQQ2z+D3nhXMFd/O1xAXZu+polOdXtqHyoXKZkiacoSEiDQ4s1RKf37tsl2aYE/hECaiCX2qrE0EmRDYsmnCNxmyBINd29ybWhvbGUtY29yZRpkCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNy00ZjFkZjAzYTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM3LTliMzk3MGJlOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgJiACpfU2RrRmVlQ3VzdG9keS1zNy05YjM5NzBiZTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5dM69r7thBgBCKgomCiQIARIgBiSN5Zm8m7TgYsr3t1jtzCt1+x9nrPTzV+JbzaJ0cwoQHg==",
            synchronizerId:
              "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
                  "SdkFeeInstrumentAdmin-s7-4f1df03a::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                id: "UNUSED",
              },
              feeRecipient:
                "SdkFeeCustody-s7-9b3970be::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              consumedGovernance: [],
            },
          },
          {
            role: "transceiver Emitter",
            templateId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:Emitter",
            contractId:
              "00868ff3f290e4f740893c6eed7d0d4b3baa790859fecd71cb9a2ca01994624b49ca121220caea6d8f41d48c7f7e733085f353c5482b04afe086b472218894e662397e44eb",
            createdEventBlob:
              "CgMyLjESngUKRQCGj/PykOT3QIk8bu19DUs7qnkIWf7NccuaLKAZlGJLScoSEiDK6m2PQdSMf35zMIXzU8VIKwSv4Ia0ciGIlOZiOX5E6xINd29ybWhvbGUtY29yZRpiCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAYjEwNTk1YmRhODFhY2FjOWRjYmQ0MGZjMTcyZjFlYTRjYmFkMWUzMTU1NGE2NDAwYmEwMWViMzYwNjFiMzI0ZAoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MTn6vnexu2EGAEIqCiYKJAgBEiDqxUWUD8R4MOlML8DNr3hesgxdKU6eaF3PXLkEQ9LAUhAe",
            synchronizerId:
              "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              owner:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              emitterId: "0",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "b10595bda81acac9dcbd40fc172f1ea4cbad1e31554a6400ba01eb36061b324d",
              },
              sequence: "3",
            },
          },
          {
            role: "covering ReplayNode",
            templateId:
              "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.Replay:ReplayNode",
            contractId:
              "00e9f61a0f52ec9da38674034b94bbaaa21e1bdce191655b6e7c33f71382fa7d9eca121220d21f3b3a59602d49ed86754e6e69a74b8248372e2b804c76af82fbba8db18ea0",
            createdEventBlob:
              "CgMyLjES+gYKRQDp9hoPUuydo4Z0A0uUu6qiHhvc4ZFlW258M/cTgvp9nsoSEiDSHzs6WWAtSe2GdU5uaadLgkg3LiuATHavgvu6jbGOoBINd29ybWhvbGUtY29yZRpmCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlIpsEapgECmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKSApGQkRudHQ6NTZlNDdjNzQxYTUxOTVjMzY2ODVmNGI1MzEwYzYzYjE5NGE3MDQ4NWE4MGE3NzJjOWZmNzI5ZDA0MjMzNTY1YgocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAArTAQrQAWrNAQrKAQrHAWLEAQpgClpyWAoSRGlnZXN0TmliYmxlU3VmZml4EkJCQDFmZGJjNjAxYzA2MTNlODBlMDhhODUxZjRmNjg2NmVmMTFiNjZiOGFiOWM4NDc1ZTU3ZDU3Yjk0MzliNjY1MzkSAgoACmAKWnJYChJEaWdlc3ROaWJibGVTdWZmaXgSQkJANjVjZjNmYzlmODZhNGFjNTcxYWFmOGQ4MGM3ODc1YmJkODBlYzU5MGI1M2E1NTJmYzZjNzczMGMyOTc2NGQ2MxICCgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE58RrssrthBgBCKgomCiQIARIgrlIsRgKSd90lSSxsAAFDxQrE+QLQlTfrBy4LRbIi5JEQHg==",
            synchronizerId:
              "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
            createArgument: {
              consumer:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              guardianGovernance:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              namespace:
                "ntt:56e47c741a5195c36685f4b5310c63b194a70485a80a772c9ff729d04233565b",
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
                        "1fdbc601c0613e80e08a851f4f6866ef11b66b8ab9c8475e57d57b9439b66539",
                    },
                    {},
                  ],
                  [
                    {
                      tag: "DigestNibbleSuffix",
                      value:
                        "65cf3fc9f86a4ac571aaf8d80c7875bbd80ec590b53a552fc6c7730c29764d63",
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
              "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00f78c7715b4293e22f3df6ff48d7550fdf2e602f32190309a60418918b657d7e9ca1212208f348ce20a5ce5350ad10024d2aa027de85a86adfa6a426c79651d47beec6d51",
            choice: "SetPaused",
            choiceArgument: {
              newPaused: true,
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-390d7946fab8fa690fd3281884dde9fd42b5e8ca2dcf924960b4c0fdff4ba540",
      actAs: [
        "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
      ],
      disclosedContracts: [],
      synchronizerId:
        "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
      packageIdSelectionPreference: [
        "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 229,
              nodeId: 1,
              contractId:
                "00f78c7715b4293e22f3df6ff48d7550fdf2e602f32190309a60418918b657d7e9ca1212208f348ce20a5ce5350ad10024d2aa027de85a86adfa6a426c79651d47beec6d51",
              templateId:
                "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:56e47c741a5195c36685f4b5310c63b194a70485a80a772c9ff729d04233565b",
                admin:
                  "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                guardianGovernance:
                  "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                nttCustody:
                  "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                reserveCustodian:
                  "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                chainId: "75",
                managerId: "0",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb",
                },
                transceiverEmitterId: "0",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                  id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
                },
                tokenConfig: "BurnMint",
                tokenDecimals: "8",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "f7673251130ca8dce504fd311170aebc8d6e32876a0d7776837456b9bf4147d8",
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
                    "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
                },
                paused: false,
                configEpoch: "1",
              },
              createdEventBlob:
                "CgMyLjES6g0KRQD3jHcVtCk+IvPfb/SNdVD98uYC8yGQMJpgQYkYtlfX6coSEiCPNIziClzlNQrRACTSqgJ96FqGrfpqQmx5ZR1HvuxtURIDbnR0GmYKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NTZlNDdjNzQxYTUxOTVjMzY2ODVmNGI1MzEwYzYzYjE5NGE3MDQ4NWE4MGE3NzJjOWZmNzI5ZDA0MjMzNTY1YgpiCmA6XlNka0J1cm5BZG1pbi1zNy00MGI1ZjA0Yjo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmMKYTpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKYgpgOl5TZGtCdXJuQWRtaW4tczctNDBiNWYwNGI6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAODE3NTdhNDk1OTdlMWU1M2ZhYjg2N2ZiZWJiMDQyNWEzMzIyODEyZDI4YTkyMjM4MGVmYzE1YWM1ZDFhYjRiYgoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKUQpPQk13b3JtaG9sZS1udHQ6MTk3ODc1ZjEyOGE1ODQ4YzIxNmMzZTM0ODAzYzdlNjQxMmNlODE5MzY3NzRmMDkxNWU3MjdlNTcyMTkwMjE3YgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAZjc2NzMyNTExMzBjYThkY2U1MDRmZDMxMTE3MGFlYmM4ZDZlMzI4NzZhMGQ3Nzc2ODM3NDU2YjliZjQxNDdkOArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAih6Uv20geNn67s1lvRIQ0g+S1i+E8A1GPqsrbCx+UZPKEhIgsd5LiYfRyL0nsA9TxQWT1Cxe7xgwznREYeXAhmIXAVMKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNy00MGI1ZjA0Yjo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqX1Nka050dEN1c3RvZHktczctYzgxMmE3NmQ6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxOSBL8q+7YQYAQioKJgokCAESIGmmSCm3P78rKh+Dk8bhZbGdye/Qss5ReEJyRsUFFFt6EB4=",
              interfaceViews: [],
              witnessParties: [
                "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              signatories: [
                "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              observers: [],
              createdAt: "2026-12-03T14:36:38.934304Z",
              packageName: "ntt",
              representativePackageId:
                "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIrgISBONMAJc=",
      },
    ],
  },
  unpause: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "0063ed3a80ebbd8d44b996d4a4d62b83b5b0b028a34be552a3d6b9b541ebd10848ca121220a2da2a42c0fd75468ec2082e6ff6c25be622b34c69ddf8274f7f71b303c74fd7",
            choice: "SetPaused",
            choiceArgument: {
              newPaused: false,
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-ed866c1c26a599e94ac5d71f63cd5709b6f0ca5629b4b302df7864cdd46fcb36",
      actAs: [
        "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
      ],
      disclosedContracts: [],
      synchronizerId:
        "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
      packageIdSelectionPreference: [
        "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 294,
              nodeId: 1,
              contractId:
                "0063ed3a80ebbd8d44b996d4a4d62b83b5b0b028a34be552a3d6b9b541ebd10848ca121220a2da2a42c0fd75468ec2082e6ff6c25be622b34c69ddf8274f7f71b303c74fd7",
              templateId:
                "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:56e47c741a5195c36685f4b5310c63b194a70485a80a772c9ff729d04233565b",
                admin:
                  "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                guardianGovernance:
                  "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                nttCustody:
                  "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                reserveCustodian:
                  "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                chainId: "75",
                managerId: "0",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb",
                },
                transceiverEmitterId: "0",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                  id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
                },
                tokenConfig: "BurnMint",
                tokenDecimals: "8",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "f7673251130ca8dce504fd311170aebc8d6e32876a0d7776837456b9bf4147d8",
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
                    "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
                },
                paused: true,
                configEpoch: "1",
              },
              createdEventBlob:
                "CgMyLjES6g0KRQBj7TqA672NRLmW1KTWK4O1sLAoo0vlUqPWubVB69EISMoSEiCi2ipCwP11Ro7CCC5v9sJb5iKzTGnd+CdPf3GzA8dP1xIDbnR0GmYKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NTZlNDdjNzQxYTUxOTVjMzY2ODVmNGI1MzEwYzYzYjE5NGE3MDQ4NWE4MGE3NzJjOWZmNzI5ZDA0MjMzNTY1YgpiCmA6XlNka0J1cm5BZG1pbi1zNy00MGI1ZjA0Yjo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmMKYTpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKYgpgOl5TZGtCdXJuQWRtaW4tczctNDBiNWYwNGI6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAODE3NTdhNDk1OTdlMWU1M2ZhYjg2N2ZiZWJiMDQyNWEzMzIyODEyZDI4YTkyMjM4MGVmYzE1YWM1ZDFhYjRiYgoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKUQpPQk13b3JtaG9sZS1udHQ6MTk3ODc1ZjEyOGE1ODQ4YzIxNmMzZTM0ODAzYzdlNjQxMmNlODE5MzY3NzRmMDkxNWU3MjdlNTcyMTkwMjE3YgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAZjc2NzMyNTExMzBjYThkY2U1MDRmZDMxMTE3MGFlYmM4ZDZlMzI4NzZhMGQ3Nzc2ODM3NDU2YjliZjQxNDdkOArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAih6Uv20geNn67s1lvRIQ0g+S1i+E8A1GPqsrbCx+UZPKEhIgsd5LiYfRyL0nsA9TxQWT1Cxe7xgwznREYeXAhmIXAVMKBAoCEAEKBAoCGAIqXlNka0J1cm5BZG1pbi1zNy00MGI1ZjA0Yjo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqX1Nka050dEN1c3RvZHktczctYzgxMmE3NmQ6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxOTwTSLO7YQYAQioKJgokCAESIAMIlMz7jLtk9j9902n0lDIJI4EDQBKvCoHII+r/r2wyEB4=",
              interfaceViews: [],
              witnessParties: [
                "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              signatories: [
                "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              observers: [],
              createdAt: "2026-12-03T14:37:34.887740Z",
              packageName: "ntt",
              representativePackageId:
                "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIzgMSBKU4vqw=",
      },
    ],
    managers: {
      managers: [
        {
          managerAddress:
            "0c4e64e31c274d23f95cb6a49afa3cf46f68ac19919bbac461bedf595d1a7463",
          contractId:
            "000ab0942989923ba93360640fbe1f491651c806653ece864c2a44e4ce42321d3dca1212200fe3308af087bfd1b57f70b8928c1126f6066a98b455eb6387722ef9eee4916b",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "sdk-owned-s7",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
            "3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2",
          contractId:
            "002cc8e8647d84a3dd4cf55e184a72a0e3d5bdaf8557eb6f92ba2db3635187ea0eca121220a1d1b0d4aff2de55e337d4b9b5f8a1d2118ae6cf088a68ce290a4d24813d622b",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "sdk-lock-s7",
          },
          reserveCustodian:
            "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
            "81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb",
          contractId:
            "00f78c7715b4293e22f3df6ff48d7550fdf2e602f32190309a60418918b657d7e9ca1212208f348ce20a5ce5350ad10024d2aa027de85a86adfa6a426c79651d47beec6d51",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
          },
          reserveCustodian:
            "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
              "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00e65e66d60b918c02e4abe64ee22526507232e8175950eecc0e7dbcd24e169f38ca121220020f8a24f239a775e9512c507de01c3aedb57dd375de95147319b72e4bc13c18",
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
                "00868ff3f290e4f740893c6eed7d0d4b3baa790859fecd71cb9a2ca01994624b49ca121220caea6d8f41d48c7f7e733085f353c5482b04afe086b472218894e662397e44eb",
              coreStateCid:
                "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
              consistencyLevel: "0",
              payer:
                "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              feeAllocation: null,
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-344e4d8bf79f3956a84d8dc1a5b289de50a21b97a9cad0ba91dddf7dc41a570a",
      actAs: [
        "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
      ],
      disclosedContracts: [
        {
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:Emitter",
          contractId:
            "00868ff3f290e4f740893c6eed7d0d4b3baa790859fecd71cb9a2ca01994624b49ca121220caea6d8f41d48c7f7e733085f353c5482b04afe086b472218894e662397e44eb",
          createdEventBlob:
            "CgMyLjESngUKRQCGj/PykOT3QIk8bu19DUs7qnkIWf7NccuaLKAZlGJLScoSEiDK6m2PQdSMf35zMIXzU8VIKwSv4Ia0ciGIlOZiOX5E6xINd29ybWhvbGUtY29yZRpiCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAYjEwNTk1YmRhODFhY2FjOWRjYmQ0MGZjMTcyZjFlYTRjYmFkMWUzMTU1NGE2NDAwYmEwMWViMzYwNjFiMzI0ZAoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MTn6vnexu2EGAEIqCiYKJAgBEiDqxUWUD8R4MOlML8DNr3hesgxdKU6eaF3PXLkEQ9LAUhAe",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
        {
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:CoreState",
          contractId:
            "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
          createdEventBlob:
            "CgMyLjESowkKRQD2tTQQ2z+D3nhXMFd/O1xAXZu+polOdXtqHyoXKZkiacoSEiDQ4s1RKf37tsl2aYE/hECaiCX2qrE0EmRDYsmnCNxmyBINd29ybWhvbGUtY29yZRpkCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNy00ZjFkZjAzYTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM3LTliMzk3MGJlOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgJiACpfU2RrRmVlQ3VzdG9keS1zNy05YjM5NzBiZTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5dM69r7thBgBCKgomCiQIARIgBiSN5Zm8m7TgYsr3t1jtzCt1+x9nrPTzV+JbzaJ0cwoQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
      ],
      synchronizerId:
        "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
      packageIdSelectionPreference: [
        "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 297,
              nodeId: 1,
              contractId:
                "00e65e66d60b918c02e4abe64ee22526507232e8175950eecc0e7dbcd24e169f38ca121220020f8a24f239a775e9512c507de01c3aedb57dd375de95147319b72e4bc13c18",
              templateId:
                "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:56e47c741a5195c36685f4b5310c63b194a70485a80a772c9ff729d04233565b",
                admin:
                  "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                guardianGovernance:
                  "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                nttCustody:
                  "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                reserveCustodian:
                  "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                chainId: "75",
                managerId: "0",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb",
                },
                transceiverEmitterId: "0",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                  id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
                },
                tokenConfig: "BurnMint",
                tokenDecimals: "8",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "f7673251130ca8dce504fd311170aebc8d6e32876a0d7776837456b9bf4147d8",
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
                    "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
                },
                paused: false,
                configEpoch: "1",
              },
              createdEventBlob:
                "CgMyLjES6g0KRQDmXmbWC5GMAuSr5k7iJSZQcjLoF1lQ7swOfbzSThafOMoSEiACD4ok8jmndelRLFB94Bw67bV903XelRRzGbcuS8E8GBIDbnR0GmYKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NTZlNDdjNzQxYTUxOTVjMzY2ODVmNGI1MzEwYzYzYjE5NGE3MDQ4NWE4MGE3NzJjOWZmNzI5ZDA0MjMzNTY1YgpiCmA6XlNka0J1cm5BZG1pbi1zNy00MGI1ZjA0Yjo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmMKYTpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKYgpgOl5TZGtCdXJuQWRtaW4tczctNDBiNWYwNGI6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAODE3NTdhNDk1OTdlMWU1M2ZhYjg2N2ZiZWJiMDQyNWEzMzIyODEyZDI4YTkyMjM4MGVmYzE1YWM1ZDFhYjRiYgoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKUQpPQk13b3JtaG9sZS1udHQ6MTk3ODc1ZjEyOGE1ODQ4YzIxNmMzZTM0ODAzYzdlNjQxMmNlODE5MzY3NzRmMDkxNWU3MjdlNTcyMTkwMjE3YgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAZjc2NzMyNTExMzBjYThkY2U1MDRmZDMxMTE3MGFlYmM4ZDZlMzI4NzZhMGQ3Nzc2ODM3NDU2YjliZjQxNDdkOArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAih6Uv20geNn67s1lvRIQ0g+S1i+E8A1GPqsrbCx+UZPKEhIgsd5LiYfRyL0nsA9TxQWT1Cxe7xgwznREYeXAhmIXAVMKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNy00MGI1ZjA0Yjo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqX1Nka050dEN1c3RvZHktczctYzgxMmE3NmQ6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxOfcyo7O7YQYAQioKJgokCAESICrGDAJOVWXy7vkm+3eoafmYmIUFBpH9qw62ZVq2ptk6EB4=",
              interfaceViews: [],
              witnessParties: [
                "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              signatories: [
                "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              observers: [],
              createdAt: "2026-12-03T14:37:40.859639Z",
              packageName: "ntt",
              representativePackageId:
                "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI0AMSBAovE6A=",
      },
    ],
    flowUrl:
      "/v1/flows/transfer?manager=81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00e65e66d60b918c02e4abe64ee22526507232e8175950eecc0e7dbcd24e169f38ca121220020f8a24f239a775e9512c507de01c3aedb57dd375de95147319b72e4bc13c18",
          createdEventBlob:
            "CgMyLjES6g0KRQDmXmbWC5GMAuSr5k7iJSZQcjLoF1lQ7swOfbzSThafOMoSEiACD4ok8jmndelRLFB94Bw67bV903XelRRzGbcuS8E8GBIDbnR0GmYKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NTZlNDdjNzQxYTUxOTVjMzY2ODVmNGI1MzEwYzYzYjE5NGE3MDQ4NWE4MGE3NzJjOWZmNzI5ZDA0MjMzNTY1YgpiCmA6XlNka0J1cm5BZG1pbi1zNy00MGI1ZjA0Yjo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmMKYTpfU2RrTnR0Q3VzdG9keS1zNy1jODEyYTc2ZDo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKYgpgOl5TZGtCdXJuQWRtaW4tczctNDBiNWYwNGI6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAODE3NTdhNDk1OTdlMWU1M2ZhYjg2N2ZiZWJiMDQyNWEzMzIyODEyZDI4YTkyMjM4MGVmYzE1YWM1ZDFhYjRiYgoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKUQpPQk13b3JtaG9sZS1udHQ6MTk3ODc1ZjEyOGE1ODQ4YzIxNmMzZTM0ODAzYzdlNjQxMmNlODE5MzY3NzRmMDkxNWU3MjdlNTcyMTkwMjE3YgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAZjc2NzMyNTExMzBjYThkY2U1MDRmZDMxMTE3MGFlYmM4ZDZlMzI4NzZhMGQ3Nzc2ODM3NDU2YjliZjQxNDdkOArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAih6Uv20geNn67s1lvRIQ0g+S1i+E8A1GPqsrbCx+UZPKEhIgsd5LiYfRyL0nsA9TxQWT1Cxe7xgwznREYeXAhmIXAVMKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNy00MGI1ZjA0Yjo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqX1Nka050dEN1c3RvZHktczctYzgxMmE3NmQ6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxOfcyo7O7YQYAQioKJgokCAESICrGDAJOVWXy7vkm+3eoafmYmIUFBpH9qw62ZVq2ptk6EB4=",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            namespace:
              "ntt:56e47c741a5195c36685f4b5310c63b194a70485a80a772c9ff729d04233565b",
            admin:
              "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            nttCustody:
              "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            reserveCustodian:
              "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            chainId: "75",
            managerId: "0",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb",
            },
            transceiverEmitterId: "0",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
            },
            tokenConfig: "BurnMint",
            tokenDecimals: "8",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "f7673251130ca8dce504fd311170aebc8d6e32876a0d7776837456b9bf4147d8",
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
                "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
            },
            paused: false,
            configEpoch: "1",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:Emitter",
          contractId:
            "00868ff3f290e4f740893c6eed7d0d4b3baa790859fecd71cb9a2ca01994624b49ca121220caea6d8f41d48c7f7e733085f353c5482b04afe086b472218894e662397e44eb",
          createdEventBlob:
            "CgMyLjESngUKRQCGj/PykOT3QIk8bu19DUs7qnkIWf7NccuaLKAZlGJLScoSEiDK6m2PQdSMf35zMIXzU8VIKwSv4Ia0ciGIlOZiOX5E6xINd29ybWhvbGUtY29yZRpiCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAYjEwNTk1YmRhODFhY2FjOWRjYmQ0MGZjMTcyZjFlYTRjYmFkMWUzMTU1NGE2NDAwYmEwMWViMzYwNjFiMzI0ZAoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MTn6vnexu2EGAEIqCiYKJAgBEiDqxUWUD8R4MOlML8DNr3hesgxdKU6eaF3PXLkEQ9LAUhAe",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            owner:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            emitterId: "0",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "b10595bda81acac9dcbd40fc172f1ea4cbad1e31554a6400ba01eb36061b324d",
            },
            sequence: "3",
          },
        },
        {
          role: "CoreState",
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:CoreState",
          contractId:
            "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
          createdEventBlob:
            "CgMyLjESowkKRQD2tTQQ2z+D3nhXMFd/O1xAXZu+polOdXtqHyoXKZkiacoSEiDQ4s1RKf37tsl2aYE/hECaiCX2qrE0EmRDYsmnCNxmyBINd29ybWhvbGUtY29yZRpkCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNy00ZjFkZjAzYTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM3LTliMzk3MGJlOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgJiACpfU2RrRmVlQ3VzdG9keS1zNy05YjM5NzBiZTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5dM69r7thBgBCKgomCiQIARIgBiSN5Zm8m7TgYsr3t1jtzCt1+x9nrPTzV+JbzaJ0cwoQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
                "SdkFeeInstrumentAdmin-s7-4f1df03a::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s7-9b3970be::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            consumedGovernance: [],
          },
        },
        {
          role: "committed canonical CoinFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
          createdEventBlob:
            "CgMyLjES0wMKRQCKHpS/bSB42fruzWW9EhDSD5LWL4TwDUY+qytsLH5Rk8oSEiCx3kuJh9HIvSewD1PFBZPULF7vGDDOdERh5cCGYhcBUxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5/nbZr7thBgBCKgomCiQIARIg7j8BSihbMIRd7SbI9m4KYxnmpYUPr0cWzkfdwHo7igMQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "0c4e64e31c274d23f95cb6a49afa3cf46f68ac19919bbac461bedf595d1a7463",
          contractId:
            "000ab0942989923ba93360640fbe1f491651c806653ece864c2a44e4ce42321d3dca1212200fe3308af087bfd1b57f70b8928c1126f6066a98b455eb6387722ef9eee4916b",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "sdk-owned-s7",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
            "3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2",
          contractId:
            "002cc8e8647d84a3dd4cf55e184a72a0e3d5bdaf8557eb6f92ba2db3635187ea0eca121220a1d1b0d4aff2de55e337d4b9b5f8a1d2118ae6cf088a68ce290a4d24813d622b",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "sdk-lock-s7",
          },
          reserveCustodian:
            "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
            "81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb",
          contractId:
            "00e65e66d60b918c02e4abe64ee22526507232e8175950eecc0e7dbcd24e169f38ca121220020f8a24f239a775e9512c507de01c3aedb57dd375de95147319b72e4bc13c18",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
          },
          reserveCustodian:
            "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
              "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "000ab0942989923ba93360640fbe1f491651c806653ece864c2a44e4ce42321d3dca1212200fe3308af087bfd1b57f70b8928c1126f6066a98b455eb6387722ef9eee4916b",
            choice: "ProposeAdminTransfer",
            choiceArgument: {
              newAdmin:
                "SdkOther-s7-2d0cd0f1::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            },
          },
        },
      ],
      commandId:
        "ntt-admin-propose-5b837a622632d329ab5529d0487add470bd272dca90e1adcedc4aed5882e011b",
      actAs: [
        "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
      ],
      disclosedContracts: [],
      synchronizerId:
        "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
      packageIdSelectionPreference: [
        "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 256,
              nodeId: 1,
              contractId:
                "000ab0942989923ba93360640fbe1f491651c806653ece864c2a44e4ce42321d3dca1212200fe3308af087bfd1b57f70b8928c1126f6066a98b455eb6387722ef9eee4916b",
              templateId:
                "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:252b84e8290a3ae6fe881940571fb12e446adb00686893100fc86cc055706b9b",
                admin:
                  "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                guardianGovernance:
                  "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                nttCustody:
                  "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                reserveCustodian:
                  "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                chainId: "75",
                managerId: "2",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "0c4e64e31c274d23f95cb6a49afa3cf46f68ac19919bbac461bedf595d1a7463",
                },
                transceiverEmitterId: "2",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                  id: "sdk-owned-s7",
                },
                tokenConfig: "LockUnlock",
                tokenDecimals: "10",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "a619c31763ace9f0021ed02a7a89443a3cb99dd8ac7b8b0382bd39933066378a",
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
                    "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
                },
                paused: false,
                configEpoch: "1",
              },
              createdEventBlob:
                "CgMyLjESrQ0KRQAKsJQpiZI7qTNgZA++H0kWUcgGZT7OhkwqROTOQjIdPcoSEiAP4zCK8Ie/0bV/cLiSjBEm9gZqmLRV62OHci757uSRaxIDbnR0GmYKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIilglqkwkKSApGQkRudHQ6MjUyYjg0ZTgyOTBhM2FlNmZlODgxOTQwNTcxZmIxMmU0NDZhZGIwMDY4Njg5MzEwMGZjODZjYzA1NTcwNmI5YgpjCmE6X1Nka093bmVkQWRtaW4tczctZmI5YTBmNTg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQpjCmE6X1Nka050dEN1c3RvZHktczctYzgxMmE3NmQ6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmMKYTpfU2RrT3duZWRBZG1pbi1zNy1mYjlhMGY1ODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwYzRlNjRlMzFjMjc0ZDIzZjk1Y2I2YTQ5YWZhM2NmNDZmNjhhYzE5OTE5YmJhYzQ2MWJlZGY1OTVkMWE3NDYzCgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxChAKDkIMc2RrLW93bmVkLXM3ChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQGE2MTljMzE3NjNhY2U5ZjAwMjFlZDAyYTdhODk0NDNhM2NiOTlkZDhhYzdiOGIwMzgyYmQzOTkzMzA2NjM3OGEK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFAIoelL9tIHjZ+u7NZb0SENIPktYvhPANRj6rK2wsflGTyhISILHeS4mH0ci9J7APU8UFk9QsXu8YMM50RGHlwIZiFwFTCgQKAhAACgQKAhgCKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxKl9TZGtOdHRDdXN0b2R5LXM3LWM4MTJhNzZkOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MSpfU2RrT3duZWRBZG1pbi1zNy1mYjlhMGY1ODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5ik4osLthBgBCKgomCiQIARIguAveE7F36WxNHEwOKXkDx0JYa2CTY2dvzYIS2gs0B8MQHg==",
              interfaceViews: [],
              witnessParties: [
                "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              signatories: [
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              observers: [],
              createdAt: "2026-12-03T14:36:42.474122Z",
              packageName: "ntt",
              representativePackageId:
                "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI8gISBBBg2ck=",
      },
    ],
  },
  accept: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:AdminTransferProposal",
            contractId:
              "0079960e82bb8670b861221a4cc63f1cb0b37060d7a5f542fa808ba890ee3711bbca12122081b430262e6abe4c6efc6b1e6794bf6a9f200906e5f84f84bbb3933d04e75263",
            choice: "AcceptAdminTransfer",
            choiceArgument: {
              managerCid:
                "000ab0942989923ba93360640fbe1f491651c806653ece864c2a44e4ce42321d3dca1212200fe3308af087bfd1b57f70b8928c1126f6066a98b455eb6387722ef9eee4916b",
              ledgerCid:
                "002d6ee9bfb8c3dad159db93a7c30107a81983cfbc537a1f2415884f33a2d855c4ca1212207c108225f090bac42867a06d49772332344f4b70e5d184a4dc9cfc117dc382a8",
              vettedFactory: {
                tag: "TransferFactoryCid",
                value:
                  "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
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
        "wormhole-sdk-187a04aff5c846dc26daf5b12c7234082f030f74cdb0c91e9dca78543eacad9e",
      actAs: [
        "SdkOther-s7-2d0cd0f1::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
      ],
      disclosedContracts: [
        {
          templateId:
            "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "000ab0942989923ba93360640fbe1f491651c806653ece864c2a44e4ce42321d3dca1212200fe3308af087bfd1b57f70b8928c1126f6066a98b455eb6387722ef9eee4916b",
          createdEventBlob:
            "CgMyLjESrQ0KRQAKsJQpiZI7qTNgZA++H0kWUcgGZT7OhkwqROTOQjIdPcoSEiAP4zCK8Ie/0bV/cLiSjBEm9gZqmLRV62OHci757uSRaxIDbnR0GmYKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIilglqkwkKSApGQkRudHQ6MjUyYjg0ZTgyOTBhM2FlNmZlODgxOTQwNTcxZmIxMmU0NDZhZGIwMDY4Njg5MzEwMGZjODZjYzA1NTcwNmI5YgpjCmE6X1Nka093bmVkQWRtaW4tczctZmI5YTBmNTg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQpjCmE6X1Nka050dEN1c3RvZHktczctYzgxMmE3NmQ6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmMKYTpfU2RrT3duZWRBZG1pbi1zNy1mYjlhMGY1ODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwYzRlNjRlMzFjMjc0ZDIzZjk1Y2I2YTQ5YWZhM2NmNDZmNjhhYzE5OTE5YmJhYzQ2MWJlZGY1OTVkMWE3NDYzCgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxChAKDkIMc2RrLW93bmVkLXM3ChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQGE2MTljMzE3NjNhY2U5ZjAwMjFlZDAyYTdhODk0NDNhM2NiOTlkZDhhYzdiOGIwMzgyYmQzOTkzMzA2NjM3OGEK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFAIoelL9tIHjZ+u7NZb0SENIPktYvhPANRj6rK2wsflGTyhISILHeS4mH0ci9J7APU8UFk9QsXu8YMM50RGHlwIZiFwFTCgQKAhAACgQKAhgCKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxKl9TZGtOdHRDdXN0b2R5LXM3LWM4MTJhNzZkOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MSpfU2RrT3duZWRBZG1pbi1zNy1mYjlhMGY1ODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5ik4osLthBgBCKgomCiQIARIguAveE7F36WxNHEwOKXkDx0JYa2CTY2dvzYIS2gs0B8MQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
        {
          templateId:
            "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "002d6ee9bfb8c3dad159db93a7c30107a81983cfbc537a1f2415884f33a2d855c4ca1212207c108225f090bac42867a06d49772332344f4b70e5d184a4dc9cfc117dc382a8",
          createdEventBlob:
            "CgMyLjESgQYKRQAtbum/uMPa0Vnbk6fDAQeoGYPPvFN6HyQViE8zothVxMoSEiB8EIIl8JC6xChnoG1JdyMyNE9LcOXRhKTcnPwRfcOCqBIDbnR0GmcKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsoCascCCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQpjCmE6X1Nka093bmVkQWRtaW4tczctZmI5YTBmNTg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwYzRlNjRlMzFjMjc0ZDIzZjk1Y2I2YTQ5YWZhM2NmNDZmNjhhYzE5OTE5YmJhYzQ2MWJlZGY1OTVkMWE3NDYzChAKDjIMMC4wMDAwMDAwMDAwCgQKAloAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxMl9TZGtPd25lZEFkbWluLXM3LWZiOWEwZjU4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MTkVxyKwu2EGAEIqCiYKJAgBEiD0t6D3tD5NbMPP0wgUW1docbbWPVOaXQZjOEYVYJESwhAe",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
        },
      ],
      synchronizerId:
        "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
      packageIdSelectionPreference: [
        "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 323,
              nodeId: 1,
              contractId:
                "0079960e82bb8670b861221a4cc63f1cb0b37060d7a5f542fa808ba890ee3711bbca12122081b430262e6abe4c6efc6b1e6794bf6a9f200906e5f84f84bbb3933d04e75263",
              templateId:
                "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:AdminTransferProposal",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                admin:
                  "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                guardianGovernance:
                  "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                newAdmin:
                  "SdkOther-s7-2d0cd0f1::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "0c4e64e31c274d23f95cb6a49afa3cf46f68ac19919bbac461bedf595d1a7463",
                },
                configEpoch: "1",
              },
              createdEventBlob:
                "CgMyLjEStQcKRQB5lg6Cu4ZwuGEiGkzGPxyws3Bg16X1QvqAi6iQ7jcRu8oSEiCBtDAmLmq+TG78ax5nlL9qnyAJBuX4T4S7s5M9BOdSYxIDbnR0GnEKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaFUFkbWluVHJhbnNmZXJQcm9wb3NhbCKYA2qVAwpjCmE6X1Nka093bmVkQWRtaW4tczctZmI5YTBmNTg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQpeClw6WlNka090aGVyLXM3LTJkMGNkMGYxOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMGM0ZTY0ZTMxYzI3NGQyM2Y5NWNiNmE0OWFmYTNjZjQ2ZjY4YWMxOTkxOWJiYWM0NjFiZWRmNTk1ZDFhNzQ2MwoECgIYAipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MSpfU2RrT3duZWRBZG1pbi1zNy1mYjlhMGY1ODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEyWlNka090aGVyLXM3LTJkMGNkMGYxOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MTl0v8q1u2EGAEIqCiYKJAgBEiBHsU5lxWe1i/cjMqkZta5/vf2OeJgh6mPCgz0NzIB1VBAe",
              interfaceViews: [],
              witnessParties: [
                "SdkOther-s7-2d0cd0f1::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              signatories: [
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
                "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              observers: [
                "SdkOther-s7-2d0cd0f1::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              ],
              createdAt: "2026-12-03T14:38:17.005940Z",
              packageName: "ntt",
              representativePackageId:
                "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI9QMSBGtBjJc=",
      },
    ],
    flowUrl:
      "/v1/flows/transfer?manager=0c4e64e31c274d23f95cb6a49afa3cf46f68ac19919bbac461bedf595d1a7463",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "000ab0942989923ba93360640fbe1f491651c806653ece864c2a44e4ce42321d3dca1212200fe3308af087bfd1b57f70b8928c1126f6066a98b455eb6387722ef9eee4916b",
          createdEventBlob:
            "CgMyLjESrQ0KRQAKsJQpiZI7qTNgZA++H0kWUcgGZT7OhkwqROTOQjIdPcoSEiAP4zCK8Ie/0bV/cLiSjBEm9gZqmLRV62OHci757uSRaxIDbnR0GmYKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIilglqkwkKSApGQkRudHQ6MjUyYjg0ZTgyOTBhM2FlNmZlODgxOTQwNTcxZmIxMmU0NDZhZGIwMDY4Njg5MzEwMGZjODZjYzA1NTcwNmI5YgpjCmE6X1Nka093bmVkQWRtaW4tczctZmI5YTBmNTg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQpjCmE6X1Nka050dEN1c3RvZHktczctYzgxMmE3NmQ6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmMKYTpfU2RrT3duZWRBZG1pbi1zNy1mYjlhMGY1ODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwYzRlNjRlMzFjMjc0ZDIzZjk1Y2I2YTQ5YWZhM2NmNDZmNjhhYzE5OTE5YmJhYzQ2MWJlZGY1OTVkMWE3NDYzCgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxChAKDkIMc2RrLW93bmVkLXM3ChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQGE2MTljMzE3NjNhY2U5ZjAwMjFlZDAyYTdhODk0NDNhM2NiOTlkZDhhYzdiOGIwMzgyYmQzOTkzMzA2NjM3OGEK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFAIoelL9tIHjZ+u7NZb0SENIPktYvhPANRj6rK2wsflGTyhISILHeS4mH0ci9J7APU8UFk9QsXu8YMM50RGHlwIZiFwFTCgQKAhAACgQKAhgCKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxKl9TZGtOdHRDdXN0b2R5LXM3LWM4MTJhNzZkOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MSpfU2RrT3duZWRBZG1pbi1zNy1mYjlhMGY1ODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5ik4osLthBgBCKgomCiQIARIguAveE7F36WxNHEwOKXkDx0JYa2CTY2dvzYIS2gs0B8MQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            namespace:
              "ntt:252b84e8290a3ae6fe881940571fb12e446adb00686893100fc86cc055706b9b",
            admin:
              "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            nttCustody:
              "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            reserveCustodian:
              "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            chainId: "75",
            managerId: "2",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "0c4e64e31c274d23f95cb6a49afa3cf46f68ac19919bbac461bedf595d1a7463",
            },
            transceiverEmitterId: "2",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              id: "sdk-owned-s7",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "a619c31763ace9f0021ed02a7a89443a3cb99dd8ac7b8b0382bd39933066378a",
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
                "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
            },
            paused: false,
            configEpoch: "1",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:Emitter",
          contractId:
            "00cfef1664e21c066b97225d7f6061e39b19334456236413ca3d32ff82afe81e6fca12122039523f37338137395de9ff2cd12e69671fc159895932a3c3a07e249e700c8a1b",
          createdEventBlob:
            "CgMyLjESngUKRQDP7xZk4hwGa5ciXX9gYeObGTNEViNkE8o9Mv+Cr+geb8oSEiA5Uj83M4E3OV3p/yzRLmlnH8FZiVkyo8OgfiSecAyKGxINd29ybWhvbGUtY29yZRpiCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgIYBApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMWI3OGUxOTMxY2FkNDI0NmNjNzZmMjFmNzUyMGQ2NWEyZDczZDA5NWIzNDRhYjFlYmNkYzJjNzk4ZDVjZmVmMQoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MTmKTiiwu2EGAEIqCiYKJAgBEiAr8T0uI/RmGUuoLJp4GDHZV4spl1qTw+zJj6NvBipunhAe",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            owner:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            emitterId: "2",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "1b78e1931cad4246cc76f21f7520d65a2d73d095b344ab1ebcdc2c798d5cfef1",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:CoreState",
          contractId:
            "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
          createdEventBlob:
            "CgMyLjESowkKRQD2tTQQ2z+D3nhXMFd/O1xAXZu+polOdXtqHyoXKZkiacoSEiDQ4s1RKf37tsl2aYE/hECaiCX2qrE0EmRDYsmnCNxmyBINd29ybWhvbGUtY29yZRpkCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNy00ZjFkZjAzYTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM3LTliMzk3MGJlOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgJiACpfU2RrRmVlQ3VzdG9keS1zNy05YjM5NzBiZTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5dM69r7thBgBCKgomCiQIARIgBiSN5Zm8m7TgYsr3t1jtzCt1+x9nrPTzV+JbzaJ0cwoQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
                "SdkFeeInstrumentAdmin-s7-4f1df03a::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s7-9b3970be::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            consumedGovernance: [],
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "002d6ee9bfb8c3dad159db93a7c30107a81983cfbc537a1f2415884f33a2d855c4ca1212207c108225f090bac42867a06d49772332344f4b70e5d184a4dc9cfc117dc382a8",
          createdEventBlob:
            "CgMyLjESgQYKRQAtbum/uMPa0Vnbk6fDAQeoGYPPvFN6HyQViE8zothVxMoSEiB8EIIl8JC6xChnoG1JdyMyNE9LcOXRhKTcnPwRfcOCqBIDbnR0GmcKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsoCascCCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQpjCmE6X1Nka093bmVkQWRtaW4tczctZmI5YTBmNTg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwYzRlNjRlMzFjMjc0ZDIzZjk1Y2I2YTQ5YWZhM2NmNDZmNjhhYzE5OTE5YmJhYzQ2MWJlZGY1OTVkMWE3NDYzChAKDjIMMC4wMDAwMDAwMDAwCgQKAloAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxMl9TZGtPd25lZEFkbWluLXM3LWZiOWEwZjU4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MTkVxyKwu2EGAEIqCiYKJAgBEiD0t6D3tD5NbMPP0wgUW1docbbWPVOaXQZjOEYVYJESwhAe",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            admin:
              "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "0c4e64e31c274d23f95cb6a49afa3cf46f68ac19919bbac461bedf595d1a7463",
            },
            balance: "0.0000000000",
            custodyHoldingCids: [],
          },
        },
        {
          role: "committed TransferFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
          createdEventBlob:
            "CgMyLjES0wMKRQCKHpS/bSB42fruzWW9EhDSD5LWL4TwDUY+qytsLH5Rk8oSEiCx3kuJh9HIvSewD1PFBZPULF7vGDDOdERh5cCGYhcBUxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5/nbZr7thBgBCKgomCiQIARIg7j8BSihbMIRd7SbI9m4KYxnmpYUPr0cWzkfdwHo7igMQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          },
        },
      ],
      missing: [
        {
          role: "custodian TransferPreapproval",
          reason: "no matching contract visible to the reader parties",
        },
      ],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "0c4e64e31c274d23f95cb6a49afa3cf46f68ac19919bbac461bedf595d1a7463",
          contractId:
            "000ab0942989923ba93360640fbe1f491651c806653ece864c2a44e4ce42321d3dca1212200fe3308af087bfd1b57f70b8928c1126f6066a98b455eb6387722ef9eee4916b",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "sdk-owned-s7",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s7-fb9a0f58::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
            "3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2",
          contractId:
            "002cc8e8647d84a3dd4cf55e184a72a0e3d5bdaf8557eb6f92ba2db3635187ea0eca121220a1d1b0d4aff2de55e337d4b9b5f8a1d2118ae6cf088a68ce290a4d24813d622b",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "sdk-lock-s7",
          },
          reserveCustodian:
            "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
            "81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb",
          contractId:
            "0048fbdb56e258fd5671c28f6634c3926df3baffad6e2c39545271d860cca92094ca1212207975d3b42afc1c8b0d90a37496a089ddf81b2edcaf27b6aa36020a648037115e",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
          },
          reserveCustodian:
            "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
            "21": {
              managerAddress:
                "5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c",
              transceiverAddress:
                "5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d",
              decimals: 8,
            },
          },
        },
      ],
    },
  },
  acceptBack: {
    flowUrl:
      "/v1/flows/transfer?manager=0c4e64e31c274d23f95cb6a49afa3cf46f68ac19919bbac461bedf595d1a7463",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00fe0f5bfd360364de8dc4ba0d04169c3c83e4b5b8836181643fa11ee0660e7849ca121220e3140223b7324742578084cececae92cc4637a76b636936ae603fd26cd77e240",
          createdEventBlob:
            "CgMyLjESng0KRQD+D1v9NgNk3o3Eug0EFpw8g+S1uINhgWQ/oR7gZg54ScoSEiDjFAIjtzJHQleAhM7OyuksxGN6drY2k2rmA/0mzXfiQBIDbnR0GmYKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIijAlqiQkKSApGQkRudHQ6MjUyYjg0ZTgyOTBhM2FlNmZlODgxOTQwNTcxZmIxMmU0NDZhZGIwMDY4Njg5MzEwMGZjODZjYzA1NTcwNmI5YgpeClw6WlNka090aGVyLXM3LTJkMGNkMGYxOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKYwphOl9TZGtOdHRDdXN0b2R5LXM3LWM4MTJhNzZkOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQpeClw6WlNka090aGVyLXM3LTJkMGNkMGYxOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoFCgMYlgEKBAoCGAQKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDBjNGU2NGUzMWMyNzRkMjNmOTVjYjZhNDlhZmEzY2Y0NmY2OGFjMTk5MTliYmFjNDYxYmVkZjU5NWQxYTc0NjMKBAoCGAQKhAEKgQFqfwprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKEAoOQgxzZGstb3duZWQtczcKEAoOegwKCkxvY2tVbmxvY2sKBAoCGBQKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAYTYxOWMzMTc2M2FjZTlmMDAyMWVkMDJhN2E4OTQ0M2EzY2I5OWRkOGFjN2I4YjAzODJiZDM5OTMzMDY2Mzc4YQrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KElRyYW5zZmVyRmFjdG9yeUNpZBJHSkUAih6Uv20geNn67s1lvRIQ0g+S1i+E8A1GPqsrbCx+UZPKEhIgsd5LiYfRyL0nsA9TxQWT1Cxe7xgwznREYeXAhmIXAVMKBAoCEAAKBAoCGAQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqX1Nka050dEN1c3RvZHktczctYzgxMmE3NmQ6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxKlpTZGtPdGhlci1zNy0yZDBjZDBmMTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE52hrQtbthBgBCKgomCiQIARIgt6g+fUQ66fy1yM5z+URC1D0AXmXEFRDCv3BCdVzlTtIQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            namespace:
              "ntt:252b84e8290a3ae6fe881940571fb12e446adb00686893100fc86cc055706b9b",
            admin:
              "SdkOther-s7-2d0cd0f1::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            nttCustody:
              "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            reserveCustodian:
              "SdkOther-s7-2d0cd0f1::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            chainId: "75",
            managerId: "2",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "0c4e64e31c274d23f95cb6a49afa3cf46f68ac19919bbac461bedf595d1a7463",
            },
            transceiverEmitterId: "2",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              id: "sdk-owned-s7",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "a619c31763ace9f0021ed02a7a89443a3cb99dd8ac7b8b0382bd39933066378a",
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
                "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
            },
            paused: false,
            configEpoch: "2",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:Emitter",
          contractId:
            "00cfef1664e21c066b97225d7f6061e39b19334456236413ca3d32ff82afe81e6fca12122039523f37338137395de9ff2cd12e69671fc159895932a3c3a07e249e700c8a1b",
          createdEventBlob:
            "CgMyLjESngUKRQDP7xZk4hwGa5ciXX9gYeObGTNEViNkE8o9Mv+Cr+geb8oSEiA5Uj83M4E3OV3p/yzRLmlnH8FZiVkyo8OgfiSecAyKGxINd29ybWhvbGUtY29yZRpiCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczctZDRkOTUxMzg6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgIYBApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMWI3OGUxOTMxY2FkNDI0NmNjNzZmMjFmNzUyMGQ2NWEyZDczZDA5NWIzNDRhYjFlYmNkYzJjNzk4ZDVjZmVmMQoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MTmKTiiwu2EGAEIqCiYKJAgBEiAr8T0uI/RmGUuoLJp4GDHZV4spl1qTw+zJj6NvBipunhAe",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            owner:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            emitterId: "2",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "1b78e1931cad4246cc76f21f7520d65a2d73d095b344ab1ebcdc2c798d5cfef1",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "f70f3e6a121d9bf26fd3018a211e5400536712902ffbcdba458d981357a41a16:Wormhole.Core.State:CoreState",
          contractId:
            "00f6b53410db3f83de785730577f3b5c405d9bbea6894e757b6a1f2a1729992269ca121220d0e2cd5129fdfbb6c97669813f84409a8825f6aab13412644362c9a708dc66c8",
          createdEventBlob:
            "CgMyLjESowkKRQD2tTQQ2z+D3nhXMFd/O1xAXZu+polOdXtqHyoXKZkiacoSEiDQ4s1RKf37tsl2aYE/hECaiCX2qrE0EmRDYsmnCNxmyBINd29ybWhvbGUtY29yZRpkCkBmNzBmM2U2YTEyMWQ5YmYyNmZkMzAxOGEyMTFlNTQwMDUzNjcxMjkwMmZmYmNkYmE0NThkOTgxMzU3YTQxYTE2EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNy00ZjFkZjAzYTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM3LTliMzk3MGJlOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQoECgJiACpfU2RrRmVlQ3VzdG9keS1zNy05YjM5NzBiZTo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5dM69r7thBgBCKgomCiQIARIgBiSN5Zm8m7TgYsr3t1jtzCt1+x9nrPTzV+JbzaJ0cwoQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
                "SdkFeeInstrumentAdmin-s7-4f1df03a::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s7-9b3970be::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            consumedGovernance: [],
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "e12daaf1e204854bf679d0e07bee989484f0708aa92ce57a2eba79c14d754cca:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "00290ee993b7dd232f234bf884fd66489a1eb5a37c80ea5ae57e74b5138b6472d5ca121220e0781d6c0219ab945e08db0623d310aebef46dbfb2ae6245af3927136a45da18",
          createdEventBlob:
            "CgMyLjES9wUKRQApDumTt90jLyNL+IT9ZkiaHrWjfIDqWuV+dLUTi2Ry1coSEiDgeB1sAhmrlF4I2wYj0xCuvvRtv7KuYkWvOScTakXaGBIDbnR0GmcKQGUxMmRhYWYxZTIwNDg1NGJmNjc5ZDBlMDdiZWU5ODk0ODRmMDcwOGFhOTJjZTU3YTJlYmE3OWMxNGQ3NTRjY2ESCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsUCasICCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQpeClw6WlNka090aGVyLXM3LTJkMGNkMGYxOjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMGM0ZTY0ZTMxYzI3NGQyM2Y5NWNiNmE0OWFmYTNjZjQ2ZjY4YWMxOTkxOWJiYWM0NjFiZWRmNTk1ZDFhNzQ2MwoQCg4yDDAuMDAwMDAwMDAwMAoECgJaACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM3LWQ0ZDk1MTM4OjoxMjIwMjYyZGEyMGRjYTVkNmFjZDNjN2QzZDg1NDllODI5YmE0NGE1MDdmOTQ2MmE5ZmUxNTc5ODhlYzRiMDQyODY4MTJaU2RrT3RoZXItczctMmQwY2QwZjE6OjEyMjAyNjJkYTIwZGNhNWQ2YWNkM2M3ZDNkODU0OWU4MjliYTQ0YTUwN2Y5NDYyYTlmZTE1Nzk4OGVjNGIwNDI4NjgxOdoa0LW7YQYAQioKJgokCAESIKMqzDnq0HvpuhaV7l5BfjdMU0VpVwFdVNy+O+mAMs3wEB4=",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            admin:
              "SdkOther-s7-2d0cd0f1::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "0c4e64e31c274d23f95cb6a49afa3cf46f68ac19919bbac461bedf595d1a7463",
            },
            balance: "0.0000000000",
            custodyHoldingCids: [],
          },
        },
        {
          role: "committed TransferFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "008a1e94bf6d2078d9faeecd65bd1210d20f92d62f84f00d463eab2b6c2c7e5193ca121220b1de4b8987d1c8bd27b00f53c50593d42c5eef1830ce744461e5c08662170153",
          createdEventBlob:
            "CgMyLjES0wMKRQCKHpS/bSB42fruzWW9EhDSD5LWL4TwDUY+qytsLH5Rk8oSEiCx3kuJh9HIvSewD1PFBZPULF7vGDDOdERh5cCGYhcBUxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNy1kNGQ5NTEzODo6MTIyMDI2MmRhMjBkY2E1ZDZhY2QzYzdkM2Q4NTQ5ZTgyOWJhNDRhNTA3Zjk0NjJhOWZlMTU3OTg4ZWM0YjA0Mjg2ODE5/nbZr7thBgBCKgomCiQIARIg7j8BSihbMIRd7SbI9m4KYxnmpYUPr0cWzkfdwHo7igMQHg==",
          synchronizerId:
            "synchronizer-1::1220890caef0cad69a1109e41f037fd1e3514d8fbf07d77d6002e0cd89ec0e3e61be",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          },
        },
      ],
      missing: [
        {
          role: "custodian TransferPreapproval",
          reason: "no matching contract visible to the reader parties",
        },
      ],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "0c4e64e31c274d23f95cb6a49afa3cf46f68ac19919bbac461bedf595d1a7463",
          contractId:
            "00fe0f5bfd360364de8dc4ba0d04169c3c83e4b5b8836181643fa11ee0660e7849ca121220e3140223b7324742578084cececae92cc4637a76b636936ae603fd26cd77e240",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "sdk-owned-s7",
          },
          reserveCustodian:
            "SdkOther-s7-2d0cd0f1::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOther-s7-2d0cd0f1::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
            "3b74e3806624d3133d384f8ed633a1441da3d3dbd3cb59e2d7d4c2eaf01a9be2",
          contractId:
            "002cc8e8647d84a3dd4cf55e184a72a0e3d5bdaf8557eb6f92ba2db3635187ea0eca121220a1d1b0d4aff2de55e337d4b9b5f8a1d2118ae6cf088a68ce290a4d24813d622b",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "sdk-lock-s7",
          },
          reserveCustodian:
            "SdkNttCustody-s7-c812a76d::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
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
            "81757a49597e1e53fab867fbebb0425a3322812d28a922380efc15ac5d1ab4bb",
          contractId:
            "0048fbdb56e258fd5671c28f6634c3926df3baffad6e2c39545271d860cca92094ca1212207975d3b42afc1c8b0d90a37496a089ddf81b2edcaf27b6aa36020a648037115e",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s7-d4d95138::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
            id: "wormhole-ntt:197875f128a5848c216c3e34803c7e6412ce81936774f0915e727e572190217b",
          },
          reserveCustodian:
            "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s7-40b5f04b::1220262da20dca5d6acd3c7d3d8549e829ba44a507f9462a9fe157988ec4b0428681",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
            "21": {
              managerAddress:
                "5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c",
              transceiverAddress:
                "5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d",
              decimals: 8,
            },
          },
        },
      ],
    },
  },
};
