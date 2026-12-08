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
        "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
      instrumentAdmin:
        "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
      managerAddress:
        "5cc5457e70904b9dc53ba45655f1836f4495f88276257b2a5e1749202d36fc6c",
      tokenDecimals: 10,
      instrumentId: "sdk-owned-s6",
      reserveCustodian:
        "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
      transceiverAddress:
        "ab01e0fa2e44abd1d4a9444deec6374a7db20fffaff227c059e2fc721584f7aa",
    },
    guardianGovernance:
      "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
    burning: {
      admin:
        "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
      instrumentAdmin:
        "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
      managerAddress:
        "d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f",
      tokenDecimals: 8,
      instrumentId:
        "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
      reserveCustodian:
        "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
      transceiverAddress:
        "7c0873bbe365ee3f24de53d0e15f3c2c230338f7058b73a0d1089beacbfeec9d",
    },
    locking: {
      admin:
        "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
      instrumentAdmin:
        "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
      managerAddress:
        "1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf",
      tokenDecimals: 10,
      instrumentId: "sdk-lock-s6",
      reserveCustodian:
        "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
      transceiverAddress:
        "fedd70dd7f8c147329f2f4e2dbc6d5a0126c0cef5e979d571f6193d1f1157d16",
    },
    nttCustody:
      "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
    user: "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
    other:
      "SdkOther-s6-2d0cd0f1::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
  },
  managers: {
    managers: [
      {
        managerAddress:
          "1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf",
        contractId:
          "00be7f03bf4d95d3c5f51aa0aa9ce24e97c92807769663712dc942577176163f2eca121220dc7e5dd2d5c9de9a263e8ff4e57045ee21d5b946adcc6fa6d4b1cfcc064d420f",
        chainId: 75,
        managerId: "1",
        tokenConfig: "LockUnlock",
        instrumentId: {
          admin:
            "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          id: "sdk-lock-s6",
        },
        reserveCustodian:
          "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
        paused: false,
        tokenDecimals: 10,
        admin:
          "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
          "5cc5457e70904b9dc53ba45655f1836f4495f88276257b2a5e1749202d36fc6c",
        contractId:
          "000d745e0d4902d1d5fd2a5eead24bbfef2dfcdee85e0ce32f05af2f5650ee5ad5ca121220cc48fb7c29d1b532a7ec5874d4ed5a34aa4dbc51fddd2629434d07b50bc4a4bc",
        chainId: 75,
        managerId: "2",
        tokenConfig: "LockUnlock",
        instrumentId: {
          admin:
            "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          id: "sdk-owned-s6",
        },
        reserveCustodian:
          "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
        paused: false,
        tokenDecimals: 10,
        admin:
          "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
          "d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f",
        contractId:
          "0062e88cc4d0a76874e0cf37e8aae9a6b416bb66b85b6b9c004876b816c47654ecca121220ec35d84c81a6270426e491635388aacd216aa6f8b6a69e1e31dd7076bd1cd589",
        chainId: 75,
        managerId: "0",
        tokenConfig: "BurnMint",
        instrumentId: {
          admin:
            "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
        },
        reserveCustodian:
          "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
        paused: false,
        tokenDecimals: 8,
        admin:
          "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
              "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "0062e88cc4d0a76874e0cf37e8aae9a6b416bb66b85b6b9c004876b816c47654ecca121220ec35d84c81a6270426e491635388aacd216aa6f8b6a69e1e31dd7076bd1cd589",
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              transceiverEmitterCid:
                "0068de287d4c626c0c52ec527686bd987cbefc79503ee79e32940f380554a446c7ca121220b350e1da4102f2d82cfc2e119804280ec2b18755833734b959d780dbd946d6b8",
              coreStateCid:
                "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
              ledgerCid: null,
              recipientChain: "2",
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000aa",
              },
              rawAmount: "100000000",
              nonce: "1077374334",
              consistencyLevel: "0",
              inputHoldingCids: [
                "007511961bed839c435a824b4ecc91c2818ef134ce94a7cb8dc97f15b7b750d17dca1212209aa6d38888645fe74e176b068114101ef5fe349c9ac8a20eeb8b2b4e3ce3878a",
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
                  "d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f",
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
        "ntt-private-send-0234bfdd7287c8160ba7e327e1a9094e4686a4c307bdcd4034e294571bd2c44f",
      actAs: [
        "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
      ],
      disclosedContracts: [
        {
          templateId:
            "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "0062e88cc4d0a76874e0cf37e8aae9a6b416bb66b85b6b9c004876b816c47654ecca121220ec35d84c81a6270426e491635388aacd216aa6f8b6a69e1e31dd7076bd1cd589",
          createdEventBlob:
            "CgMyLjES6g0KRQBi6IzE0KdodODPN+iq6aa0FrtmuFtrnABIdrgWxHZU7MoSEiDsNdhMgaYnBCbkkWNTiKrNIWqm+Lamnh4x3XB2vRzViRIDbnR0GmYKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6YTdhZDJiYTVjNjg0MzhiYjA2MWRkZTkxZGQwODZiMWE4MWFjOWQ2NWM1MjdhODZjNzY5NTlhYzM5ZGQ2YjQxNApiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZDJiNDI3MGE4ZjllZGFjMjE1MjUyODRlNTlmMDU3NjExNjNjNmQ1NDdkZmVkYzEyNGFjNjdhMGJmNTBmZjEzZgoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKUQpPQk13b3JtaG9sZS1udHQ6NjAyM2I4ODdlY2I4MTc2MWQzMjQ0MjE1YTJkNWQwMWE1MTc4N2I4ODNkNTAwZGQxODgwMjQwMzZkYjBjMTk4YQoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAZWIzODY5M2FjYzk4OGE2ZjY5YjhiNzcxMGVmODc2Y2NlNDM0OWRlZmU1NmRhMDM1NGU1M2NkZTIzMzUwMzA5YQrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAVYTm2Egy1x0UnJIE4IBPyPzc3YoEkOndXbYjl6CmNpTKEhIgOtO01ZTi77AMqStXqrqQcHdLgEN/VYGUnLi2BUKnnyoKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0OehiyQAVYgYAQioKJgokCAESIMVZUm6AlK7JZN7Rl71UlOY5RRP4SbyOzZW4OLrUOPxgEB4=",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
          contractId:
            "0068de287d4c626c0c52ec527686bd987cbefc79503ee79e32940f380554a446c7ca121220b350e1da4102f2d82cfc2e119804280ec2b18755833734b959d780dbd946d6b8",
          createdEventBlob:
            "CgMyLjESngUKRQBo3ih9TGJsDFLsUnaGvZh8vvx5UD7nnjKUDzgFVKRGx8oSEiCzUOHaQQLy2Cz8LhGYBCgOwrGHVYM3NLlZ14Db2UbWuBINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAN2MwODczYmJlMzY1ZWUzZjI0ZGU1M2QwZTE1ZjNjMmMyMzAzMzhmNzA1OGI3M2EwZDEwODliZWFjYmZlZWM5ZAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NDnoYskAFWIGAEIqCiYKJAgBEiC81Htrzz3IsfPTEY1MSOrDFinKe92BtdAXic98uNdIthAe",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
          createdEventBlob:
            "CgMyLjESowkKRQDMGyjaA4A4QRcTFq/0gvrPiqOMJAfC0gDxaiRV2s2BGsoSEiDlJy5zU9WPbjFs1lp4v0PrziInHR+yssAZ740xM8ZzvBINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ54vJ3ABViBgBCKgomCiQIARIgcx4hFGLL4jEO8RL0KJyDBffY3JE2Gt9rih92UtccvRkQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
          createdEventBlob:
            "CgMyLjES0wMKRQBVhObYSDLXHRSckgTggE/I/NzdigSQ6d1dtiOXoKY2lMoSEiA607TVlOLvsAypK1equpBwd0uAQ39VgZScuLYFQqefKhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ58wKmABViBgBCKgomCiQIARIg4jk0h3wVeDUW78kKgKXtXApPO0NV7KEuqnHdeBdFCSoQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
      ],
      synchronizerId:
        "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
      packageIdSelectionPreference: [
        "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970",
      ],
    },
    flowUrl:
      "/v1/flows/transfer?manager=d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "0062e88cc4d0a76874e0cf37e8aae9a6b416bb66b85b6b9c004876b816c47654ecca121220ec35d84c81a6270426e491635388aacd216aa6f8b6a69e1e31dd7076bd1cd589",
          createdEventBlob:
            "CgMyLjES6g0KRQBi6IzE0KdodODPN+iq6aa0FrtmuFtrnABIdrgWxHZU7MoSEiDsNdhMgaYnBCbkkWNTiKrNIWqm+Lamnh4x3XB2vRzViRIDbnR0GmYKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6YTdhZDJiYTVjNjg0MzhiYjA2MWRkZTkxZGQwODZiMWE4MWFjOWQ2NWM1MjdhODZjNzY5NTlhYzM5ZGQ2YjQxNApiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZDJiNDI3MGE4ZjllZGFjMjE1MjUyODRlNTlmMDU3NjExNjNjNmQ1NDdkZmVkYzEyNGFjNjdhMGJmNTBmZjEzZgoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKUQpPQk13b3JtaG9sZS1udHQ6NjAyM2I4ODdlY2I4MTc2MWQzMjQ0MjE1YTJkNWQwMWE1MTc4N2I4ODNkNTAwZGQxODgwMjQwMzZkYjBjMTk4YQoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAZWIzODY5M2FjYzk4OGE2ZjY5YjhiNzcxMGVmODc2Y2NlNDM0OWRlZmU1NmRhMDM1NGU1M2NkZTIzMzUwMzA5YQrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAVYTm2Egy1x0UnJIE4IBPyPzc3YoEkOndXbYjl6CmNpTKEhIgOtO01ZTi77AMqStXqrqQcHdLgEN/VYGUnLi2BUKnnyoKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0OehiyQAVYgYAQioKJgokCAESIMVZUm6AlK7JZN7Rl71UlOY5RRP4SbyOzZW4OLrUOPxgEB4=",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            namespace:
              "ntt:a7ad2ba5c68438bb061dde91dd086b1a81ac9d65c527a86c76959ac39dd6b414",
            admin:
              "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            nttCustody:
              "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            reserveCustodian:
              "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            chainId: "75",
            managerId: "0",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f",
            },
            transceiverEmitterId: "0",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
            },
            tokenConfig: "BurnMint",
            tokenDecimals: "8",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "eb38693acc988a6f69b8b7710ef876cce4349defe56da0354e53cde23350309a",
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
                "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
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
            "0068de287d4c626c0c52ec527686bd987cbefc79503ee79e32940f380554a446c7ca121220b350e1da4102f2d82cfc2e119804280ec2b18755833734b959d780dbd946d6b8",
          createdEventBlob:
            "CgMyLjESngUKRQBo3ih9TGJsDFLsUnaGvZh8vvx5UD7nnjKUDzgFVKRGx8oSEiCzUOHaQQLy2Cz8LhGYBCgOwrGHVYM3NLlZ14Db2UbWuBINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAN2MwODczYmJlMzY1ZWUzZjI0ZGU1M2QwZTE1ZjNjMmMyMzAzMzhmNzA1OGI3M2EwZDEwODliZWFjYmZlZWM5ZAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NDnoYskAFWIGAEIqCiYKJAgBEiC81Htrzz3IsfPTEY1MSOrDFinKe92BtdAXic98uNdIthAe",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            owner:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            emitterId: "0",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "7c0873bbe365ee3f24de53d0e15f3c2c230338f7058b73a0d1089beacbfeec9d",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
          createdEventBlob:
            "CgMyLjESowkKRQDMGyjaA4A4QRcTFq/0gvrPiqOMJAfC0gDxaiRV2s2BGsoSEiDlJy5zU9WPbjFs1lp4v0PrziInHR+yssAZ740xM8ZzvBINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ54vJ3ABViBgBCKgomCiQIARIgcx4hFGLL4jEO8RL0KJyDBffY3JE2Gt9rih92UtccvRkQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
                "SdkFeeInstrumentAdmin-s6-4f1df03a::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s6-9b3970be::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "committed canonical CoinFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
          createdEventBlob:
            "CgMyLjES0wMKRQBVhObYSDLXHRSckgTggE/I/NzdigSQ6d1dtiOXoKY2lMoSEiA607TVlOLvsAypK1equpBwd0uAQ39VgZScuLYFQqefKhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ58wKmABViBgBCKgomCiQIARIg4jk0h3wVeDUW78kKgKXtXApPO0NV7KEuqnHdeBdFCSoQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf",
          contractId:
            "00be7f03bf4d95d3c5f51aa0aa9ce24e97c92807769663712dc942577176163f2eca121220dc7e5dd2d5c9de9a263e8ff4e57045ee21d5b946adcc6fa6d4b1cfcc064d420f",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            id: "sdk-lock-s6",
          },
          reserveCustodian:
            "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
            "5cc5457e70904b9dc53ba45655f1836f4495f88276257b2a5e1749202d36fc6c",
          contractId:
            "000d745e0d4902d1d5fd2a5eead24bbfef2dfcdee85e0ce32f05af2f5650ee5ad5ca121220cc48fb7c29d1b532a7ec5874d4ed5a34aa4dbc51fddd2629434d07b50bc4a4bc",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            id: "sdk-owned-s6",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
            "d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f",
          contractId:
            "0062e88cc4d0a76874e0cf37e8aae9a6b416bb66b85b6b9c004876b816c47654ecca121220ec35d84c81a6270426e491635388aacd216aa6f8b6a69e1e31dd7076bd1cd589",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
          },
          reserveCustodian:
            "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
              offset: 474,
              nodeId: 1,
              contractId:
                "0042023eacbd5448924975301511bf73919e791f16f380efe28d7758bd68dade4cca121220c3c6e32ce22f34cf458ded20611e327bd6c7ec6c531d20a6028778b8f0e2d168",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                  id: "sdk-lock-s6",
                },
                owner:
                  "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
                      "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                      id: "sdk-lock-s6",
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
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ],
              signatories: [
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ],
              observers: [],
              createdAt: "2026-12-08T01:10:13.205342Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI2QUSBJUG+mw=",
      },
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 477,
              nodeId: 10,
              contractId:
                "007511961bed839c435a824b4ecc91c2818ef134ce94a7cb8dc97f15b7b750d17dca1212209aa6d38888645fe74e176b068114101ef5fe349c9ac8a20eeb8b2b4e3ce3878a",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                  id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
                },
                owner:
                  "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
                      "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                      id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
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
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ],
              signatories: [
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ],
              observers: [],
              createdAt: "2026-12-08T01:10:17.781989Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI4QUSBJUG+mw=",
      },
    ],
    transaction: {
      updateId:
        "1220e9473c80fd762b78eace01f63b401ae279215de33920a1cfca14108419919dae",
      commandId:
        "ntt-private-send-0234bfdd7287c8160ba7e327e1a9094e4686a4c307bdcd4034e294571bd2c44f",
      workflowId: "",
      effectiveAt: "2026-12-08T01:10:23.983759Z",
      events: [
        {
          ExercisedEvent: {
            offset: 481,
            nodeId: 0,
            contractId:
              "0062e88cc4d0a76874e0cf37e8aae9a6b416bb66b85b6b9c004876b816c47654ecca121220ec35d84c81a6270426e491635388aacd216aa6f8b6a69e1e31dd7076bd1cd589",
            templateId:
              "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              transceiverEmitterCid:
                "0068de287d4c626c0c52ec527686bd987cbefc79503ee79e32940f380554a446c7ca121220b350e1da4102f2d82cfc2e119804280ec2b18755833734b959d780dbd946d6b8",
              coreStateCid:
                "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
              ledgerCid: null,
              recipientChain: "2",
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000aa",
              },
              rawAmount: "100000000.0000000000",
              nonce: "1077374334",
              consistencyLevel: "0",
              inputHoldingCids: [
                "007511961bed839c435a824b4ecc91c2818ef134ce94a7cb8dc97f15b7b750d17dca1212209aa6d38888645fe74e176b068114101ef5fe349c9ac8a20eeb8b2b4e3ce3878a",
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
                  "d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f",
              },
              expectedRecipientManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              },
            },
            actingParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            lastDescendantNodeId: 10,
            exerciseResult: {
              registrar:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              owner:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              emitterId: "0",
              sequence: "2",
              nonce: "1077374334",
              consistencyLevel: "0",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff10d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002389c0d8c82445f58283c9f03d9f8607619451a1ed9023a8bf35fcb81f001bec8004f994e5454080000000005f5e100eb38693acc988a6f69b8b7710ef876cce4349defe56da0354e53cde23350309a00000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
            },
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 481,
            nodeId: 3,
            contractId:
              "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "9cc2cbc838ef38dc2c7f34014c9c452bcf71b8e2a4f939235fc0b5d0924b185e:Splice.Api.Token.BurnMintV1:BurnMintFactory",
            choice: "BurnMintFactory_BurnMint",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
              },
              inputHoldingCids: [
                "007511961bed839c435a824b4ecc91c2818ef134ce94a7cb8dc97f15b7b750d17dca1212209aa6d38888645fe74e176b068114101ef5fe349c9ac8a20eeb8b2b4e3ce3878a",
              ],
              outputs: [
                {
                  owner:
                    "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                  amount: "1.5000000000",
                  context: {
                    values: {},
                  },
                },
              ],
              extraActors: [
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            lastDescendantNodeId: 6,
            exerciseResult: {
              outputCids: [
                "00e3f1e148fd13883d6ba82627e0e500ae8d111bf8e4277d07634101366e6072caca12122002540d13349999f74e693b91ae1d7f850b27e1328eadd93fcf00547a59f486d7",
              ],
            },
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 481,
            nodeId: 5,
            contractId:
              "007511961bed839c435a824b4ecc91c2818ef134ce94a7cb8dc97f15b7b750d17dca1212209aa6d38888645fe74e176b068114101ef5fe349c9ac8a20eeb8b2b4e3ce3878a",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            interfaceId:
              "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
            choice: "Archive",
            choiceArgument: {},
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
            offset: 481,
            nodeId: 6,
            contractId:
              "00e3f1e148fd13883d6ba82627e0e500ae8d111bf8e4277d07634101366e6072caca12122002540d13349999f74e693b91ae1d7f850b27e1328eadd93fcf00547a59f486d7",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
              },
              owner:
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              amount: "1.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            observers: [],
            createdAt: "2026-12-08T01:10:23.983759Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
        {
          ExercisedEvent: {
            offset: 481,
            nodeId: 7,
            contractId:
              "0068de287d4c626c0c52ec527686bd987cbefc79503ee79e32940f380554a446c7ca121220b350e1da4102f2d82cfc2e119804280ec2b18755833734b959d780dbd946d6b8",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
            interfaceId: null,
            choice: "PublishMessage",
            choiceArgument: {
              nonce: "1077374334",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff10d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002389c0d8c82445f58283c9f03d9f8607619451a1ed9023a8bf35fcb81f001bec8004f994e5454080000000005f5e100eb38693acc988a6f69b8b7710ef876cce4349defe56da0354e53cde23350309a00000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
              consistencyLevel: "0",
              coreStateCid:
                "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
              payer:
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            lastDescendantNodeId: 10,
            exerciseResult: {
              _1: "0042f50d079d179c65d20a3ba5c173a8df273123c787caca5cbf97c884e052e470ca12122062e48f792d3f60070d8e3b65ee7363a1d564c5ea35d128a4eaf809c3c5658755",
              _2: {
                registrar:
                  "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                owner:
                  "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                emitterId: "0",
                sequence: "2",
                nonce: "1077374334",
                consistencyLevel: "0",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff10d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002389c0d8c82445f58283c9f03d9f8607619451a1ed9023a8bf35fcb81f001bec8004f994e5454080000000005f5e100eb38693acc988a6f69b8b7710ef876cce4349defe56da0354e53cde23350309a00000000000000000000000000000000000000000000000000000000000000aa00020000",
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
            offset: 481,
            nodeId: 8,
            contractId:
              "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            },
            actingParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            lastDescendantNodeId: 8,
            exerciseResult:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 481,
            nodeId: 9,
            contractId:
              "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "ChargeMessageFee",
            choiceArgument: {
              payer:
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            },
            actingParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            lastDescendantNodeId: 9,
            exerciseResult:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 481,
            nodeId: 10,
            contractId:
              "0042f50d079d179c65d20a3ba5c173a8df273123c787caca5cbf97c884e052e470ca12122062e48f792d3f60070d8e3b65ee7363a1d564c5ea35d128a4eaf809c3c5658755",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              owner:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              emitterId: "0",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "7c0873bbe365ee3f24de53d0e15f3c2c230338f7058b73a0d1089beacbfeec9d",
              },
              sequence: "3",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            observers: [],
            createdAt: "2026-12-08T01:10:23.983759Z",
            packageName: "wormhole-core",
            representativePackageId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225",
            acsDelta: false,
          },
        },
      ],
      offset: 481,
      synchronizerId:
        "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
      traceContext: {
        traceparent: "00-1f49c441d51420be2a9e550a095af8cc-72d2365f2095642c-03",
        tracestate: null,
      },
      recordTime: "2026-12-08T01:10:24.017602Z",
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
              "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00be7f03bf4d95d3c5f51aa0aa9ce24e97c92807769663712dc942577176163f2eca121220dc7e5dd2d5c9de9a263e8ff4e57045ee21d5b946adcc6fa6d4b1cfcc064d420f",
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              transceiverEmitterCid:
                "00428b725564011075e282809972e412cd2e74026e30012323a975075f91ca717dca12122067ed369384a1f1ff5ffb0f8d97f1842845e037d66bf7f045bea97ea076175b33",
              coreStateCid:
                "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
              ledgerCid:
                "007bedd967ad33a7cdff38a562644a3a89ac6090a4f8a31cec25ba2f0948c3e9aaca12122036037f35eb89f95ba9ebc8e1a0a85ec82c4b3618fbc54b8730d9021dd45fdaab",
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
                "0042023eacbd5448924975301511bf73919e791f16f380efe28d7758bd68dade4cca121220c3c6e32ce22f34cf458ded20611e327bd6c7ec6c531d20a6028778b8f0e2d168",
              ],
              feeAllocation: null,
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "004faf8ce5cc02156b42d815d0e0c86c88003f667bdd7fdfb9fbb52a637ad39d7bca121220018d68d9f63229937bb54ca2d04d53274993d19caf3baf4e9e54763fcf6d0a18",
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
                  "1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf",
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
        "ntt-private-send-38a4e2e6d4a9d18c75a921b3af9dc198611c81f3dd7541e9a0117c84db03ac91",
      actAs: [
        "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
      ],
      disclosedContracts: [
        {
          templateId:
            "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00be7f03bf4d95d3c5f51aa0aa9ce24e97c92807769663712dc942577176163f2eca121220dc7e5dd2d5c9de9a263e8ff4e57045ee21d5b946adcc6fa6d4b1cfcc064d420f",
          createdEventBlob:
            "CgMyLjES0wwKRQC+fwO/TZXTxfUaoKqc4k6XySgHdpZjcS3JQldxdhY/LsoSEiDcfl3S1cnemiY+j/TlcEXuIdW5Rq3Mb6bUsc/MBk1CDxIDbnR0GmYKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6ZDIwYjI1ZjJkNGZjMmFmMzgyOGZiYjc5OGE4MTJhNThjMDRlNjA1NTRkOGM3NWJjMmU3YjAzMjg1OGU2NTIxNAprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKYwphOl9TZGtOdHRDdXN0b2R5LXM2LWM4MTJhNzZkOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDFhY2IxYzBkZTJiOGUyZDgwZmEzYTAzMTFkOTc0MzZjOWIyNzJjM2YyYWM4ZDc0ODg0M2E1NTVhODU5MWI4YmYKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKDwoNQgtzZGstbG9jay1zNgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkA0ZDBlMzc3ODE0NTBlYjE4MGFhYTA2MjY1ZDc0NzkzOTZkNDRjMTgyMzIzODIxODhiZDRhMWRjMTFkY2Q2ZDk5CtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQBVhObYSDLXHRSckgTggE/I/NzdigSQ6d1dtiOXoKY2lMoSEiA607TVlOLvsAypK1equpBwd0uAQ39VgZScuLYFQqefKgoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NCpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ5ee/sABViBgBCKgomCiQIARIgiJaVcWxLIU0yMmxQ53VpiXTnxFSoTnnaTYt8NVgo7eAQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
          contractId:
            "00428b725564011075e282809972e412cd2e74026e30012323a975075f91ca717dca12122067ed369384a1f1ff5ffb0f8d97f1842845e037d66bf7f045bea97ea076175b33",
          createdEventBlob:
            "CgMyLjESngUKRQBCi3JVZAEQdeKCgJly5BLNLnQCbjABIyOpdQdfkcpxfcoSEiBn7TaThKHx/1/7D42X8YQoReA31mv38EW+qX6gdhdbMxINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYAgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAZmVkZDcwZGQ3ZjhjMTQ3MzI5ZjJmNGUyZGJjNmQ1YTAxMjZjMGNlZjVlOTc5ZDU3MWY2MTkzZDFmMTE1N2QxNgoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NDnPCeYAFWIGAEIqCiYKJAgBEiC2st3IkiUIDMLY7WwOxuD2Tje/HI+Mu2mhyAk8xsCBPxAe",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
          createdEventBlob:
            "CgMyLjESowkKRQDMGyjaA4A4QRcTFq/0gvrPiqOMJAfC0gDxaiRV2s2BGsoSEiDlJy5zU9WPbjFs1lp4v0PrziInHR+yssAZ740xM8ZzvBINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ54vJ3ABViBgBCKgomCiQIARIgcx4hFGLL4jEO8RL0KJyDBffY3JE2Gt9rih92UtccvRkQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
        {
          templateId:
            "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "007bedd967ad33a7cdff38a562644a3a89ac6090a4f8a31cec25ba2f0948c3e9aaca12122036037f35eb89f95ba9ebc8e1a0a85ec82c4b3618fbc54b8730d9021dd45fdaab",
          createdEventBlob:
            "CgMyLjESqAUKRQB77dlnrTOnzf84pWJkSjqJrGCQpPijHOwlui8JSMPpqsoSEiA2A38164n5W6nryOGgqF7ILEs2GPvFS4cw2QId1F/aqxIDbnR0GmcKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyItICas8CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDFhY2IxYzBkZTJiOGUyZDgwZmEzYTAzMTFkOTc0MzZjOWIyNzJjM2YyYWM4ZDc0ODg0M2E1NTVhODU5MWI4YmYKEAoOMgwwLjAwMDAwMDAwMDAKBAoCWgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ5ee/sABViBgBCKgomCiQIARIgp57RbJ6FRw2n1VQQoJKXPnsMf+hp1Nw9NzuELoWe/1oQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
          createdEventBlob:
            "CgMyLjES0wMKRQBVhObYSDLXHRSckgTggE/I/NzdigSQ6d1dtiOXoKY2lMoSEiA607TVlOLvsAypK1equpBwd0uAQ39VgZScuLYFQqefKhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ58wKmABViBgBCKgomCiQIARIg4jk0h3wVeDUW78kKgKXtXApPO0NV7KEuqnHdeBdFCSoQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "004faf8ce5cc02156b42d815d0e0c86c88003f667bdd7fdfb9fbb52a637ad39d7bca121220018d68d9f63229937bb54ca2d04d53274993d19caf3baf4e9e54763fcf6d0a18",
          createdEventBlob:
            "CgMyLjESvQUKRQBPr4zlzAIVa0LYFdDgyGyIAD9me91/37n7tSpjetOde8oSEiABjWjZ9jIpk3u1TKLQTVMnSZPRnK87r06eVHY/z20KGBINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIu4BausBCmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKDwoNQgtzZGstbG9jay1zNipfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ5DfwSARViBgBCKgomCiQIARIg2cpKe9kdvDUx8qOC39IjhfAjsGA2KtTRZidlZqwrh/YQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
      ],
      synchronizerId:
        "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
      packageIdSelectionPreference: [
        "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970",
      ],
    },
    flowUrl:
      "/v1/flows/transfer?manager=1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00be7f03bf4d95d3c5f51aa0aa9ce24e97c92807769663712dc942577176163f2eca121220dc7e5dd2d5c9de9a263e8ff4e57045ee21d5b946adcc6fa6d4b1cfcc064d420f",
          createdEventBlob:
            "CgMyLjES0wwKRQC+fwO/TZXTxfUaoKqc4k6XySgHdpZjcS3JQldxdhY/LsoSEiDcfl3S1cnemiY+j/TlcEXuIdW5Rq3Mb6bUsc/MBk1CDxIDbnR0GmYKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6ZDIwYjI1ZjJkNGZjMmFmMzgyOGZiYjc5OGE4MTJhNThjMDRlNjA1NTRkOGM3NWJjMmU3YjAzMjg1OGU2NTIxNAprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKYwphOl9TZGtOdHRDdXN0b2R5LXM2LWM4MTJhNzZkOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDFhY2IxYzBkZTJiOGUyZDgwZmEzYTAzMTFkOTc0MzZjOWIyNzJjM2YyYWM4ZDc0ODg0M2E1NTVhODU5MWI4YmYKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKDwoNQgtzZGstbG9jay1zNgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkA0ZDBlMzc3ODE0NTBlYjE4MGFhYTA2MjY1ZDc0NzkzOTZkNDRjMTgyMzIzODIxODhiZDRhMWRjMTFkY2Q2ZDk5CtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQBVhObYSDLXHRSckgTggE/I/NzdigSQ6d1dtiOXoKY2lMoSEiA607TVlOLvsAypK1equpBwd0uAQ39VgZScuLYFQqefKgoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NCpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ5ee/sABViBgBCKgomCiQIARIgiJaVcWxLIU0yMmxQ53VpiXTnxFSoTnnaTYt8NVgo7eAQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            namespace:
              "ntt:d20b25f2d4fc2af3828fbb798a812a58c04e60554d8c75bc2e7b032858e65214",
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            nttCustody:
              "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            reserveCustodian:
              "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            chainId: "75",
            managerId: "1",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf",
            },
            transceiverEmitterId: "1",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              id: "sdk-lock-s6",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "4d0e37781450eb180aaa06265d7479396d44c18232382188bd4a1dc11dcd6d99",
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
                "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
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
            "00428b725564011075e282809972e412cd2e74026e30012323a975075f91ca717dca12122067ed369384a1f1ff5ffb0f8d97f1842845e037d66bf7f045bea97ea076175b33",
          createdEventBlob:
            "CgMyLjESngUKRQBCi3JVZAEQdeKCgJly5BLNLnQCbjABIyOpdQdfkcpxfcoSEiBn7TaThKHx/1/7D42X8YQoReA31mv38EW+qX6gdhdbMxINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYAgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAZmVkZDcwZGQ3ZjhjMTQ3MzI5ZjJmNGUyZGJjNmQ1YTAxMjZjMGNlZjVlOTc5ZDU3MWY2MTkzZDFmMTE1N2QxNgoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NDnPCeYAFWIGAEIqCiYKJAgBEiC2st3IkiUIDMLY7WwOxuD2Tje/HI+Mu2mhyAk8xsCBPxAe",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            owner:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            emitterId: "1",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "fedd70dd7f8c147329f2f4e2dbc6d5a0126c0cef5e979d571f6193d1f1157d16",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
          createdEventBlob:
            "CgMyLjESowkKRQDMGyjaA4A4QRcTFq/0gvrPiqOMJAfC0gDxaiRV2s2BGsoSEiDlJy5zU9WPbjFs1lp4v0PrziInHR+yssAZ740xM8ZzvBINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ54vJ3ABViBgBCKgomCiQIARIgcx4hFGLL4jEO8RL0KJyDBffY3JE2Gt9rih92UtccvRkQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
                "SdkFeeInstrumentAdmin-s6-4f1df03a::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s6-9b3970be::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "007bedd967ad33a7cdff38a562644a3a89ac6090a4f8a31cec25ba2f0948c3e9aaca12122036037f35eb89f95ba9ebc8e1a0a85ec82c4b3618fbc54b8730d9021dd45fdaab",
          createdEventBlob:
            "CgMyLjESqAUKRQB77dlnrTOnzf84pWJkSjqJrGCQpPijHOwlui8JSMPpqsoSEiA2A38164n5W6nryOGgqF7ILEs2GPvFS4cw2QId1F/aqxIDbnR0GmcKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyItICas8CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDFhY2IxYzBkZTJiOGUyZDgwZmEzYTAzMTFkOTc0MzZjOWIyNzJjM2YyYWM4ZDc0ODg0M2E1NTVhODU5MWI4YmYKEAoOMgwwLjAwMDAwMDAwMDAKBAoCWgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ5ee/sABViBgBCKgomCiQIARIgp57RbJ6FRw2n1VQQoJKXPnsMf+hp1Nw9NzuELoWe/1oQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf",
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
            "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
          createdEventBlob:
            "CgMyLjES0wMKRQBVhObYSDLXHRSckgTggE/I/NzdigSQ6d1dtiOXoKY2lMoSEiA607TVlOLvsAypK1equpBwd0uAQ39VgZScuLYFQqefKhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ58wKmABViBgBCKgomCiQIARIg4jk0h3wVeDUW78kKgKXtXApPO0NV7KEuqnHdeBdFCSoQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          },
        },
        {
          role: "custodian TransferPreapproval",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "004faf8ce5cc02156b42d815d0e0c86c88003f667bdd7fdfb9fbb52a637ad39d7bca121220018d68d9f63229937bb54ca2d04d53274993d19caf3baf4e9e54763fcf6d0a18",
          createdEventBlob:
            "CgMyLjESvQUKRQBPr4zlzAIVa0LYFdDgyGyIAD9me91/37n7tSpjetOde8oSEiABjWjZ9jIpk3u1TKLQTVMnSZPRnK87r06eVHY/z20KGBINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIu4BausBCmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKDwoNQgtzZGstbG9jay1zNipfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ5DfwSARViBgBCKgomCiQIARIg2cpKe9kdvDUx8qOC39IjhfAjsGA2KtTRZidlZqwrh/YQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            owner:
              "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              id: "sdk-lock-s6",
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
            "1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf",
          contractId:
            "00be7f03bf4d95d3c5f51aa0aa9ce24e97c92807769663712dc942577176163f2eca121220dc7e5dd2d5c9de9a263e8ff4e57045ee21d5b946adcc6fa6d4b1cfcc064d420f",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            id: "sdk-lock-s6",
          },
          reserveCustodian:
            "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
            "5cc5457e70904b9dc53ba45655f1836f4495f88276257b2a5e1749202d36fc6c",
          contractId:
            "000d745e0d4902d1d5fd2a5eead24bbfef2dfcdee85e0ce32f05af2f5650ee5ad5ca121220cc48fb7c29d1b532a7ec5874d4ed5a34aa4dbc51fddd2629434d07b50bc4a4bc",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            id: "sdk-owned-s6",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
            "d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f",
          contractId:
            "0062e88cc4d0a76874e0cf37e8aae9a6b416bb66b85b6b9c004876b816c47654ecca121220ec35d84c81a6270426e491635388aacd216aa6f8b6a69e1e31dd7076bd1cd589",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
          },
          reserveCustodian:
            "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
              offset: 474,
              nodeId: 1,
              contractId:
                "0042023eacbd5448924975301511bf73919e791f16f380efe28d7758bd68dade4cca121220c3c6e32ce22f34cf458ded20611e327bd6c7ec6c531d20a6028778b8f0e2d168",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                  id: "sdk-lock-s6",
                },
                owner:
                  "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
                      "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                      id: "sdk-lock-s6",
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
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ],
              signatories: [
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ],
              observers: [],
              createdAt: "2026-12-08T01:10:13.205342Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI2QUSBHCxPj4=",
      },
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 481,
              nodeId: 6,
              contractId:
                "00e3f1e148fd13883d6ba82627e0e500ae8d111bf8e4277d07634101366e6072caca12122002540d13349999f74e693b91ae1d7f850b27e1328eadd93fcf00547a59f486d7",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                  id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
                },
                owner:
                  "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
                      "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                      id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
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
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ],
              signatories: [
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ],
              observers: [],
              createdAt: "2026-12-08T01:10:23.983759Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI5QUSBHCxPj4=",
      },
    ],
    transaction: {
      updateId:
        "1220db441dc7ee996de45571c5db37c6c26eda0432dd236885483370e72631ac3f50",
      commandId:
        "ntt-private-send-38a4e2e6d4a9d18c75a921b3af9dc198611c81f3dd7541e9a0117c84db03ac91",
      workflowId: "",
      effectiveAt: "2026-12-08T01:10:24.489489Z",
      events: [
        {
          ExercisedEvent: {
            offset: 484,
            nodeId: 0,
            contractId:
              "00be7f03bf4d95d3c5f51aa0aa9ce24e97c92807769663712dc942577176163f2eca121220dc7e5dd2d5c9de9a263e8ff4e57045ee21d5b946adcc6fa6d4b1cfcc064d420f",
            templateId:
              "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              transceiverEmitterCid:
                "00428b725564011075e282809972e412cd2e74026e30012323a975075f91ca717dca12122067ed369384a1f1ff5ffb0f8d97f1842845e037d66bf7f045bea97ea076175b33",
              coreStateCid:
                "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
              ledgerCid:
                "007bedd967ad33a7cdff38a562644a3a89ac6090a4f8a31cec25ba2f0948c3e9aaca12122036037f35eb89f95ba9ebc8e1a0a85ec82c4b3618fbc54b8730d9021dd45fdaab",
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
                "0042023eacbd5448924975301511bf73919e791f16f380efe28d7758bd68dade4cca121220c3c6e32ce22f34cf458ded20611e327bd6c7ec6c531d20a6028778b8f0e2d168",
              ],
              feeAllocation: null,
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "004faf8ce5cc02156b42d815d0e0c86c88003f667bdd7fdfb9fbb52a637ad39d7bca121220018d68d9f63229937bb54ca2d04d53274993d19caf3baf4e9e54763fcf6d0a18",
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
                  "1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf",
              },
              expectedRecipientManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              },
            },
            actingParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            lastDescendantNodeId: 16,
            exerciseResult: {
              registrar:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              owner:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              emitterId: "1",
              sequence: "2",
              nonce: "7",
              consistencyLevel: "0",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff101acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002389c0d8c82445f58283c9f03d9f8607619451a1ed9023a8bf35fcb81f001bec8004f994e5454080000000008f0d1804d0e37781450eb180aaa06265d7479396d44c18232382188bd4a1dc11dcd6d9900000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
            },
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 484,
            nodeId: 4,
            contractId:
              "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "55ba4deb0ad4662c4168b39859738a0e91388d252286480c7331b3f71a517281:Splice.Api.Token.TransferInstructionV1:TransferFactory",
            choice: "TransferFactory_Transfer",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              transfer: {
                sender:
                  "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                receiver:
                  "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                amount: "1.5000000000",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                  id: "sdk-lock-s6",
                },
                requestedAt: "2026-12-08T01:10:24.489489Z",
                executeBefore: "2026-12-09T01:10:24.489489Z",
                inputHoldingCids: [
                  "0042023eacbd5448924975301511bf73919e791f16f380efe28d7758bd68dade4cca121220c3c6e32ce22f34cf458ded20611e327bd6c7ec6c531d20a6028778b8f0e2d168",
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
                        "004faf8ce5cc02156b42d815d0e0c86c88003f667bdd7fdfb9fbb52a637ad39d7bca121220018d68d9f63229937bb54ca2d04d53274993d19caf3baf4e9e54763fcf6d0a18",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            lastDescendantNodeId: 9,
            exerciseResult: {
              output: {
                tag: "TransferInstructionResult_Completed",
                value: {
                  receiverHoldingCids: [
                    "0068dab5e58bc64dacf249e831a6d88a5d3b15eff7ffb180f1fc8493b3d8aea456ca1212208d70dcdc66d5315c7260cea53af2ce58886759032ab4293b75bac6d5f6fd4d71",
                  ],
                },
              },
              senderChangeCids: [
                "005d93be5b80aaa407ee881a64e214bc7eb8c0076b8cc723b1b4b2e9d890bdc0fdca121220f8451cc9bbd5764f71f0875b22c955c2d285a4e767cad00810bda6002ab40a55",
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
            offset: 484,
            nodeId: 6,
            contractId:
              "0042023eacbd5448924975301511bf73919e791f16f380efe28d7758bd68dade4cca121220c3c6e32ce22f34cf458ded20611e327bd6c7ec6c531d20a6028778b8f0e2d168",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            interfaceId:
              "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
            choice: "Archive",
            choiceArgument: {},
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
            offset: 484,
            nodeId: 7,
            contractId:
              "005d93be5b80aaa407ee881a64e214bc7eb8c0076b8cc723b1b4b2e9d890bdc0fdca121220f8451cc9bbd5764f71f0875b22c955c2d285a4e767cad00810bda6002ab40a55",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                id: "sdk-lock-s6",
              },
              owner:
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              amount: "98.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            observers: [],
            createdAt: "2026-12-08T01:10:24.489489Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
        {
          ExercisedEvent: {
            offset: 484,
            nodeId: 8,
            contractId:
              "004faf8ce5cc02156b42d815d0e0c86c88003f667bdd7fdfb9fbb52a637ad39d7bca121220018d68d9f63229937bb54ca2d04d53274993d19caf3baf4e9e54763fcf6d0a18",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
            interfaceId: null,
            choice: "TransferPreapproval_Receive",
            choiceArgument: {
              receiver:
                "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              amount: "1.5000000000",
              expectedInstrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                id: "sdk-lock-s6",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            lastDescendantNodeId: 9,
            exerciseResult:
              "0068dab5e58bc64dacf249e831a6d88a5d3b15eff7ffb180f1fc8493b3d8aea456ca1212208d70dcdc66d5315c7260cea53af2ce58886759032ab4293b75bac6d5f6fd4d71",
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 484,
            nodeId: 9,
            contractId:
              "0068dab5e58bc64dacf249e831a6d88a5d3b15eff7ffb180f1fc8493b3d8aea456ca1212208d70dcdc66d5315c7260cea53af2ce58886759032ab4293b75bac6d5f6fd4d71",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                id: "sdk-lock-s6",
              },
              owner:
                "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              amount: "1.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            observers: [],
            createdAt: "2026-12-08T01:10:24.489489Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 484,
            nodeId: 11,
            contractId:
              "007bedd967ad33a7cdff38a562644a3a89ac6090a4f8a31cec25ba2f0948c3e9aaca12122036037f35eb89f95ba9ebc8e1a0a85ec82c4b3618fbc54b8730d9021dd45fdaab",
            templateId:
              "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Ledger:LockedLedger",
            interfaceId: null,
            choice: "Credit",
            choiceArgument: {
              amount: "1.5000000000",
              newCustodyHoldingCids: [
                "0068dab5e58bc64dacf249e831a6d88a5d3b15eff7ffb180f1fc8493b3d8aea456ca1212208d70dcdc66d5315c7260cea53af2ce58886759032ab4293b75bac6d5f6fd4d71",
              ],
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            lastDescendantNodeId: 12,
            exerciseResult:
              "003105e44cba82238bccf090913cf121438b538876dd7e69a4df7944895670413cca121220e80be7a3d38bc162e5af5140df4cb2643bde9291e35916c1498e04d50f9e2972",
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 484,
            nodeId: 12,
            contractId:
              "003105e44cba82238bccf090913cf121438b538876dd7e69a4df7944895670413cca121220e80be7a3d38bc162e5af5140df4cb2643bde9291e35916c1498e04d50f9e2972",
            templateId:
              "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Ledger:LockedLedger",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              admin:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf",
              },
              balance: "1.5000000000",
              custodyHoldingCids: [
                "0068dab5e58bc64dacf249e831a6d88a5d3b15eff7ffb180f1fc8493b3d8aea456ca1212208d70dcdc66d5315c7260cea53af2ce58886759032ab4293b75bac6d5f6fd4d71",
              ],
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            observers: [],
            createdAt: "2026-12-08T01:10:24.489489Z",
            packageName: "ntt",
            representativePackageId:
              "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 484,
            nodeId: 13,
            contractId:
              "00428b725564011075e282809972e412cd2e74026e30012323a975075f91ca717dca12122067ed369384a1f1ff5ffb0f8d97f1842845e037d66bf7f045bea97ea076175b33",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
            interfaceId: null,
            choice: "PublishMessage",
            choiceArgument: {
              nonce: "7",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff101acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002389c0d8c82445f58283c9f03d9f8607619451a1ed9023a8bf35fcb81f001bec8004f994e5454080000000008f0d1804d0e37781450eb180aaa06265d7479396d44c18232382188bd4a1dc11dcd6d9900000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
              consistencyLevel: "0",
              coreStateCid:
                "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
              payer:
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            lastDescendantNodeId: 16,
            exerciseResult: {
              _1: "00485b53cdf28adb34cc4e3df3a3b078a42b1b0ef9e9b06b1741d094e08b0d1027ca1212205517cfe53e20089578afdb34fbde445e8ba87cc8cc23b9a8648db9f4a16ab995",
              _2: {
                registrar:
                  "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                owner:
                  "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                emitterId: "1",
                sequence: "2",
                nonce: "7",
                consistencyLevel: "0",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff101acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002389c0d8c82445f58283c9f03d9f8607619451a1ed9023a8bf35fcb81f001bec8004f994e5454080000000008f0d1804d0e37781450eb180aaa06265d7479396d44c18232382188bd4a1dc11dcd6d9900000000000000000000000000000000000000000000000000000000000000aa00020000",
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
            offset: 484,
            nodeId: 14,
            contractId:
              "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            },
            actingParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            lastDescendantNodeId: 14,
            exerciseResult:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 484,
            nodeId: 15,
            contractId:
              "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "ChargeMessageFee",
            choiceArgument: {
              payer:
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            },
            actingParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            lastDescendantNodeId: 15,
            exerciseResult:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 484,
            nodeId: 16,
            contractId:
              "00485b53cdf28adb34cc4e3df3a3b078a42b1b0ef9e9b06b1741d094e08b0d1027ca1212205517cfe53e20089578afdb34fbde445e8ba87cc8cc23b9a8648db9f4a16ab995",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              owner:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              emitterId: "1",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "fedd70dd7f8c147329f2f4e2dbc6d5a0126c0cef5e979d571f6193d1f1157d16",
              },
              sequence: "3",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            observers: [],
            createdAt: "2026-12-08T01:10:24.489489Z",
            packageName: "wormhole-core",
            representativePackageId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225",
            acsDelta: false,
          },
        },
      ],
      offset: 484,
      synchronizerId:
        "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
      traceContext: {
        traceparent: "00-77ea719f568eaddee44ccaa267b4b910-dff1ed1a55e30085-03",
        tracestate: null,
      },
      recordTime: "2026-12-08T01:10:24.517597Z",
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
              "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "0062e88cc4d0a76874e0cf37e8aae9a6b416bb66b85b6b9c004876b816c47654ecca121220ec35d84c81a6270426e491635388aacd216aa6f8b6a69e1e31dd7076bd1cd589",
            choice: "Mint",
            choiceArgument: {
              executor:
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              coreStateCid:
                "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
              replayNodeCid:
                "00e36629addb8263b343a82595cd082cbda11204f8bd8b48eaf6243e3204172715ca1212201a108086b4d833b8c8893b5252fa2c4219c263726a9ae1ea8d30764f2b96b561",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "01000000000100f55d465cdb856717015cff4be6972006bc02b4b5ccf3409031293b09463ac25c2a529eefa49a028083a7a8e09cc3c8a6291df58b3ad0a0bde0333f2fe4dd9c82016b1758f9000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006621501688ff7c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0fd2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f00910000000000000000000000000000000000000000000000000006621501688ff700000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd389c0d8c82445f58283c9f03d9f8607619451a1ed9023a8bf35fcb81f001bec8004b0000",
              },
              recipient:
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              depositPreapprovalCid:
                "00740b07113cb6743bea2e5dd74b8e3bab10714fdc81a20937032cd49c0b435fabca12122091f4ad1be26329189d1047839fa55bfd66a2154f421376657366f4a04e6630ed",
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
        "ntt-private-redeem-2fa634af9f5364b1f1f93f7e7825812940d2303729a1403a362f678b4a57b1bf",
      actAs: [
        "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
      ],
      disclosedContracts: [
        {
          templateId:
            "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "0062e88cc4d0a76874e0cf37e8aae9a6b416bb66b85b6b9c004876b816c47654ecca121220ec35d84c81a6270426e491635388aacd216aa6f8b6a69e1e31dd7076bd1cd589",
          createdEventBlob:
            "CgMyLjES6g0KRQBi6IzE0KdodODPN+iq6aa0FrtmuFtrnABIdrgWxHZU7MoSEiDsNdhMgaYnBCbkkWNTiKrNIWqm+Lamnh4x3XB2vRzViRIDbnR0GmYKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6YTdhZDJiYTVjNjg0MzhiYjA2MWRkZTkxZGQwODZiMWE4MWFjOWQ2NWM1MjdhODZjNzY5NTlhYzM5ZGQ2YjQxNApiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZDJiNDI3MGE4ZjllZGFjMjE1MjUyODRlNTlmMDU3NjExNjNjNmQ1NDdkZmVkYzEyNGFjNjdhMGJmNTBmZjEzZgoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKUQpPQk13b3JtaG9sZS1udHQ6NjAyM2I4ODdlY2I4MTc2MWQzMjQ0MjE1YTJkNWQwMWE1MTc4N2I4ODNkNTAwZGQxODgwMjQwMzZkYjBjMTk4YQoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAZWIzODY5M2FjYzk4OGE2ZjY5YjhiNzcxMGVmODc2Y2NlNDM0OWRlZmU1NmRhMDM1NGU1M2NkZTIzMzUwMzA5YQrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAVYTm2Egy1x0UnJIE4IBPyPzc3YoEkOndXbYjl6CmNpTKEhIgOtO01ZTi77AMqStXqrqQcHdLgEN/VYGUnLi2BUKnnyoKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0OehiyQAVYgYAQioKJgokCAESIMVZUm6AlK7JZN7Rl71UlOY5RRP4SbyOzZW4OLrUOPxgEB4=",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
          createdEventBlob:
            "CgMyLjESowkKRQDMGyjaA4A4QRcTFq/0gvrPiqOMJAfC0gDxaiRV2s2BGsoSEiDlJy5zU9WPbjFs1lp4v0PrziInHR+yssAZ740xM8ZzvBINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ54vJ3ABViBgBCKgomCiQIARIgcx4hFGLL4jEO8RL0KJyDBffY3JE2Gt9rih92UtccvRkQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
          contractId:
            "00e36629addb8263b343a82595cd082cbda11204f8bd8b48eaf6243e3204172715ca1212201a108086b4d833b8c8893b5252fa2c4219c263726a9ae1ea8d30764f2b96b561",
          createdEventBlob:
            "CgMyLjES1QQKRQDjZimt24Jjs0OoJZXNCCy9oRIE+L2LSOr2JD4yBBcnFcoSEiAaEICGtNgzuMiJO1JS+ixCGcJjcmqa4eqNMHZPK5a1YRINd29ybWhvbGUtY29yZRp4CkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GhxHdWFyZGlhbkdvdmVybmFuY2VSZXBsYXlOb2RlIuQBauEBCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NApICkZCRG50dDphN2FkMmJhNWM2ODQzOGJiMDYxZGRlOTFkZDA4NmIxYTgxYWM5ZDY1YzUyN2E4NmM3Njk1OWFjMzlkZDZiNDE0ChwKGnIYChJEaWdlc3ROaWJibGVQcmVmaXgSAkIACgoKCGoGCgQKAmIAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0OeaHvgAVYgYAQioKJgokCAESII/F11A40z3sunnmQxOhHzZtEUuvnJKCbStAsjzOM9k4EB4=",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
        {
          templateId:
            "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Deposit:DepositPreapproval",
          contractId:
            "00740b07113cb6743bea2e5dd74b8e3bab10714fdc81a20937032cd49c0b435fabca12122091f4ad1be26329189d1047839fa55bfd66a2154f421376657366f4a04e6630ed",
          createdEventBlob:
            "CgMyLjES4wUKRQB0CwcRPLZ0O+ouXddLjjurEHFP3IGiCTcDLNScC0Nfq8oSEiCR9K0b4mMpGJ0QR4OfpVv9ZqIVT0ITdmVzZvSgTmYw7RIDbnR0Gm4KQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSB0RlcG9zaXQaEkRlcG9zaXRQcmVhcHByb3ZhbCKrAmqoAgpdCls6WVNka1VzZXItczYtMDVlOGIxMDc6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CsYBCsMBasABCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NApRCk9CTXdvcm1ob2xlLW50dDo2MDIzYjg4N2VjYjgxNzYxZDMyNDQyMTVhMmQ1ZDAxYTUxNzg3Yjg4M2Q1MDBkZDE4ODAyNDAzNmRiMGMxOThhKllTZGtVc2VyLXM2LTA1ZThiMTA3OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NDJnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NDkw0B0BFWIGAEIqCiYKJAgBEiD73LWpnM1BEW2w8HuQ/EBqyi/8JnL69Y3yR+7qqvaEaBAe",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
          createdEventBlob:
            "CgMyLjES0wMKRQBVhObYSDLXHRSckgTggE/I/NzdigSQ6d1dtiOXoKY2lMoSEiA607TVlOLvsAypK1equpBwd0uAQ39VgZScuLYFQqefKhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ58wKmABViBgBCKgomCiQIARIg4jk0h3wVeDUW78kKgKXtXApPO0NV7KEuqnHdeBdFCSoQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
      ],
      synchronizerId:
        "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
      packageIdSelectionPreference: [
        "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970",
      ],
    },
    flowUrl:
      "/v1/flows/mint?manager=d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f&digest=2fa634af9f5364b1f1f93f7e7825812940d2303729a1403a362f678b4a57b1bf&recipient=SdkUser-s6-05e8b107%3A%3A1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
    flow: {
      flow: "mint",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "0062e88cc4d0a76874e0cf37e8aae9a6b416bb66b85b6b9c004876b816c47654ecca121220ec35d84c81a6270426e491635388aacd216aa6f8b6a69e1e31dd7076bd1cd589",
          createdEventBlob:
            "CgMyLjES6g0KRQBi6IzE0KdodODPN+iq6aa0FrtmuFtrnABIdrgWxHZU7MoSEiDsNdhMgaYnBCbkkWNTiKrNIWqm+Lamnh4x3XB2vRzViRIDbnR0GmYKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6YTdhZDJiYTVjNjg0MzhiYjA2MWRkZTkxZGQwODZiMWE4MWFjOWQ2NWM1MjdhODZjNzY5NTlhYzM5ZGQ2YjQxNApiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZDJiNDI3MGE4ZjllZGFjMjE1MjUyODRlNTlmMDU3NjExNjNjNmQ1NDdkZmVkYzEyNGFjNjdhMGJmNTBmZjEzZgoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKUQpPQk13b3JtaG9sZS1udHQ6NjAyM2I4ODdlY2I4MTc2MWQzMjQ0MjE1YTJkNWQwMWE1MTc4N2I4ODNkNTAwZGQxODgwMjQwMzZkYjBjMTk4YQoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAZWIzODY5M2FjYzk4OGE2ZjY5YjhiNzcxMGVmODc2Y2NlNDM0OWRlZmU1NmRhMDM1NGU1M2NkZTIzMzUwMzA5YQrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAVYTm2Egy1x0UnJIE4IBPyPzc3YoEkOndXbYjl6CmNpTKEhIgOtO01ZTi77AMqStXqrqQcHdLgEN/VYGUnLi2BUKnnyoKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0OehiyQAVYgYAQioKJgokCAESIMVZUm6AlK7JZN7Rl71UlOY5RRP4SbyOzZW4OLrUOPxgEB4=",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            namespace:
              "ntt:a7ad2ba5c68438bb061dde91dd086b1a81ac9d65c527a86c76959ac39dd6b414",
            admin:
              "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            nttCustody:
              "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            reserveCustodian:
              "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            chainId: "75",
            managerId: "0",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f",
            },
            transceiverEmitterId: "0",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
            },
            tokenConfig: "BurnMint",
            tokenDecimals: "8",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "eb38693acc988a6f69b8b7710ef876cce4349defe56da0354e53cde23350309a",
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
                "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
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
            "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
          createdEventBlob:
            "CgMyLjESowkKRQDMGyjaA4A4QRcTFq/0gvrPiqOMJAfC0gDxaiRV2s2BGsoSEiDlJy5zU9WPbjFs1lp4v0PrziInHR+yssAZ740xM8ZzvBINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ54vJ3ABViBgBCKgomCiQIARIgcx4hFGLL4jEO8RL0KJyDBffY3JE2Gt9rih92UtccvRkQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
                "SdkFeeInstrumentAdmin-s6-4f1df03a::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s6-9b3970be::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "covering GuardianGovernanceReplayNode",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
          contractId:
            "00e36629addb8263b343a82595cd082cbda11204f8bd8b48eaf6243e3204172715ca1212201a108086b4d833b8c8893b5252fa2c4219c263726a9ae1ea8d30764f2b96b561",
          createdEventBlob:
            "CgMyLjES1QQKRQDjZimt24Jjs0OoJZXNCCy9oRIE+L2LSOr2JD4yBBcnFcoSEiAaEICGtNgzuMiJO1JS+ixCGcJjcmqa4eqNMHZPK5a1YRINd29ybWhvbGUtY29yZRp4CkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GhxHdWFyZGlhbkdvdmVybmFuY2VSZXBsYXlOb2RlIuQBauEBCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NApICkZCRG50dDphN2FkMmJhNWM2ODQzOGJiMDYxZGRlOTFkZDA4NmIxYTgxYWM5ZDY1YzUyN2E4NmM3Njk1OWFjMzlkZDZiNDE0ChwKGnIYChJEaWdlc3ROaWJibGVQcmVmaXgSAkIACgoKCGoGCgQKAmIAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0OeaHvgAVYgYAQioKJgokCAESII/F11A40z3sunnmQxOhHzZtEUuvnJKCbStAsjzOM9k4EB4=",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            namespace:
              "ntt:a7ad2ba5c68438bb061dde91dd086b1a81ac9d65c527a86c76959ac39dd6b414",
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
            "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Deposit:DepositPreapproval",
          contractId:
            "00740b07113cb6743bea2e5dd74b8e3bab10714fdc81a20937032cd49c0b435fabca12122091f4ad1be26329189d1047839fa55bfd66a2154f421376657366f4a04e6630ed",
          createdEventBlob:
            "CgMyLjES4wUKRQB0CwcRPLZ0O+ouXddLjjurEHFP3IGiCTcDLNScC0Nfq8oSEiCR9K0b4mMpGJ0QR4OfpVv9ZqIVT0ITdmVzZvSgTmYw7RIDbnR0Gm4KQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSB0RlcG9zaXQaEkRlcG9zaXRQcmVhcHByb3ZhbCKrAmqoAgpdCls6WVNka1VzZXItczYtMDVlOGIxMDc6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CsYBCsMBasABCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NApRCk9CTXdvcm1ob2xlLW50dDo2MDIzYjg4N2VjYjgxNzYxZDMyNDQyMTVhMmQ1ZDAxYTUxNzg3Yjg4M2Q1MDBkZDE4ODAyNDAzNmRiMGMxOThhKllTZGtVc2VyLXM2LTA1ZThiMTA3OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NDJnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NDkw0B0BFWIGAEIqCiYKJAgBEiD73LWpnM1BEW2w8HuQ/EBqyi/8JnL69Y3yR+7qqvaEaBAe",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            owner:
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
            },
          },
        },
        {
          role: "committed canonical CoinFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
          createdEventBlob:
            "CgMyLjES0wMKRQBVhObYSDLXHRSckgTggE/I/NzdigSQ6d1dtiOXoKY2lMoSEiA607TVlOLvsAypK1equpBwd0uAQ39VgZScuLYFQqefKhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ58wKmABViBgBCKgomCiQIARIg4jk0h3wVeDUW78kKgKXtXApPO0NV7KEuqnHdeBdFCSoQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf",
          contractId:
            "00be7f03bf4d95d3c5f51aa0aa9ce24e97c92807769663712dc942577176163f2eca121220dc7e5dd2d5c9de9a263e8ff4e57045ee21d5b946adcc6fa6d4b1cfcc064d420f",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            id: "sdk-lock-s6",
          },
          reserveCustodian:
            "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
            "5cc5457e70904b9dc53ba45655f1836f4495f88276257b2a5e1749202d36fc6c",
          contractId:
            "000d745e0d4902d1d5fd2a5eead24bbfef2dfcdee85e0ce32f05af2f5650ee5ad5ca121220cc48fb7c29d1b532a7ec5874d4ed5a34aa4dbc51fddd2629434d07b50bc4a4bc",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            id: "sdk-owned-s6",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
            "d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f",
          contractId:
            "0062e88cc4d0a76874e0cf37e8aae9a6b416bb66b85b6b9c004876b816c47654ecca121220ec35d84c81a6270426e491635388aacd216aa6f8b6a69e1e31dd7076bd1cd589",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
          },
          reserveCustodian:
            "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
              offset: 474,
              nodeId: 1,
              contractId:
                "0042023eacbd5448924975301511bf73919e791f16f380efe28d7758bd68dade4cca121220c3c6e32ce22f34cf458ded20611e327bd6c7ec6c531d20a6028778b8f0e2d168",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                  id: "sdk-lock-s6",
                },
                owner:
                  "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
                      "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                      id: "sdk-lock-s6",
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
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ],
              signatories: [
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ],
              observers: [],
              createdAt: "2026-12-08T01:10:13.205342Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI2QUSBO6lH2I=",
      },
    ],
    transaction: {
      updateId:
        "12202c810cb0e40661a85f540f3158f98c6c64c7b0cba7cb730893924d677285695a",
      commandId:
        "ntt-private-redeem-2fa634af9f5364b1f1f93f7e7825812940d2303729a1403a362f678b4a57b1bf",
      workflowId: "",
      effectiveAt: "2026-12-08T01:10:17.781989Z",
      events: [
        {
          ExercisedEvent: {
            offset: 477,
            nodeId: 0,
            contractId:
              "0062e88cc4d0a76874e0cf37e8aae9a6b416bb66b85b6b9c004876b816c47654ecca121220ec35d84c81a6270426e491635388aacd216aa6f8b6a69e1e31dd7076bd1cd589",
            templateId:
              "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Mint",
            choiceArgument: {
              executor:
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              coreStateCid:
                "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
              replayNodeCid:
                "00e36629addb8263b343a82595cd082cbda11204f8bd8b48eaf6243e3204172715ca1212201a108086b4d833b8c8893b5252fa2c4219c263726a9ae1ea8d30764f2b96b561",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "01000000000100f55d465cdb856717015cff4be6972006bc02b4b5ccf3409031293b09463ac25c2a529eefa49a028083a7a8e09cc3c8a6291df58b3ad0a0bde0333f2fe4dd9c82016b1758f9000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006621501688ff7c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0fd2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f00910000000000000000000000000000000000000000000000000006621501688ff700000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd389c0d8c82445f58283c9f03d9f8607619451a1ed9023a8bf35fcb81f001bec8004b0000",
              },
              recipient:
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              depositPreapprovalCid:
                "00740b07113cb6743bea2e5dd74b8e3bab10714fdc81a20937032cd49c0b435fabca12122091f4ad1be26329189d1047839fa55bfd66a2154f421376657366f4a04e6630ed",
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
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
                  "389c0d8c82445f58283c9f03d9f8607619451a1ed9023a8bf35fcb81f001bec8",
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
            offset: 477,
            nodeId: 1,
            contractId:
              "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            },
            actingParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            lastDescendantNodeId: 1,
            exerciseResult:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 477,
            nodeId: 2,
            contractId:
              "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "VerifyAndConsumeGuardianGovernanceVAA",
            choiceArgument: {
              encodedVAA: {
                tag: "EncodedVaa",
                value:
                  "01000000000100f55d465cdb856717015cff4be6972006bc02b4b5ccf3409031293b09463ac25c2a529eefa49a028083a7a8e09cc3c8a6291df58b3ad0a0bde0333f2fe4dd9c82016b1758f9000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006621501688ff7c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0fd2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f00910000000000000000000000000000000000000000000000000006621501688ff700000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd389c0d8c82445f58283c9f03d9f8607619451a1ed9023a8bf35fcb81f001bec8004b0000",
              },
              namespace:
                "ntt:a7ad2ba5c68438bb061dde91dd086b1a81ac9d65c527a86c76959ac39dd6b414",
              replayNodeCid:
                "00e36629addb8263b343a82595cd082cbda11204f8bd8b48eaf6243e3204172715ca1212201a108086b4d833b8c8893b5252fa2c4219c263726a9ae1ea8d30764f2b96b561",
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
                        "f55d465cdb856717015cff4be6972006bc02b4b5ccf3409031293b09463ac25c",
                    },
                    s: {
                      tag: "EcdsaSignatureS",
                      value:
                        "2a529eefa49a028083a7a8e09cc3c8a6291df58b3ad0a0bde0333f2fe4dd9c82",
                    },
                    v: "1",
                  },
                ],
                timestamp: "1796692217",
                nonce: "0",
                emitterChain: "2",
                emitterAddress: {
                  tag: "EmitterAddress",
                  value:
                    "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                },
                sequence: {
                  tag: "VaaSequence",
                  value: "0006621501688ff7",
                },
                consistencyLevel: "200",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0fd2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f00910000000000000000000000000000000000000000000000000006621501688ff700000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd389c0d8c82445f58283c9f03d9f8607619451a1ed9023a8bf35fcb81f001bec8004b0000",
                },
                body: {
                  tag: "HexBytes",
                  value:
                    "6b1758f9000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006621501688ff7c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0fd2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f00910000000000000000000000000000000000000000000000000006621501688ff700000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd389c0d8c82445f58283c9f03d9f8607619451a1ed9023a8bf35fcb81f001bec8004b0000",
                },
                hash: {
                  tag: "VaaDigest",
                  value:
                    "2fa634af9f5364b1f1f93f7e7825812940d2303729a1403a362f678b4a57b1bf",
                },
              },
              _2: "0026dcb71f4c8463a293c2b2d0527bf0bcc7e7473fac03a050a90776702fbda62eca1212209f2a307d429761295a4d3dd695f29a2e26848c677af43cd2af1fe550c25f9f98",
            },
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 477,
            nodeId: 4,
            contractId:
              "00e36629addb8263b343a82595cd082cbda11204f8bd8b48eaf6243e3204172715ca1212201a108086b4d833b8c8893b5252fa2c4219c263726a9ae1ea8d30764f2b96b561",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
            interfaceId: null,
            choice: "ConsumeGuardianGovernanceDigest",
            choiceArgument: {
              digest: {
                tag: "VaaDigest",
                value:
                  "2fa634af9f5364b1f1f93f7e7825812940d2303729a1403a362f678b4a57b1bf",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            lastDescendantNodeId: 5,
            exerciseResult:
              "0026dcb71f4c8463a293c2b2d0527bf0bcc7e7473fac03a050a90776702fbda62eca1212209f2a307d429761295a4d3dd695f29a2e26848c677af43cd2af1fe550c25f9f98",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 477,
            nodeId: 5,
            contractId:
              "0026dcb71f4c8463a293c2b2d0527bf0bcc7e7473fac03a050a90776702fbda62eca1212209f2a307d429761295a4d3dd695f29a2e26848c677af43cd2af1fe550c25f9f98",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              namespace:
                "ntt:a7ad2ba5c68438bb061dde91dd086b1a81ac9d65c527a86c76959ac39dd6b414",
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
                        "2fa634af9f5364b1f1f93f7e7825812940d2303729a1403a362f678b4a57b1bf",
                    },
                    {},
                  ],
                ],
              },
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            observers: [],
            createdAt: "2026-12-08T01:10:17.781989Z",
            packageName: "wormhole-core",
            representativePackageId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 477,
            nodeId: 8,
            contractId:
              "00740b07113cb6743bea2e5dd74b8e3bab10714fdc81a20937032cd49c0b435fabca12122091f4ad1be26329189d1047839fa55bfd66a2154f421376657366f4a04e6630ed",
            templateId:
              "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Deposit:DepositPreapproval",
            interfaceId: null,
            choice: "Deposit",
            choiceArgument: {
              amount: "2.5000000000",
              factoryCid:
                "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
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
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
            offset: 477,
            nodeId: 9,
            contractId:
              "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "9cc2cbc838ef38dc2c7f34014c9c452bcf71b8e2a4f939235fc0b5d0924b185e:Splice.Api.Token.BurnMintV1:BurnMintFactory",
            choice: "BurnMintFactory_BurnMint",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
              },
              inputHoldingCids: [],
              outputs: [
                {
                  owner:
                    "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                  amount: "2.5000000000",
                  context: {
                    values: {},
                  },
                },
              ],
              extraActors: [
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            lastDescendantNodeId: 10,
            exerciseResult: {
              outputCids: [
                "007511961bed839c435a824b4ecc91c2818ef134ce94a7cb8dc97f15b7b750d17dca1212209aa6d38888645fe74e176b068114101ef5fe349c9ac8a20eeb8b2b4e3ce3878a",
              ],
            },
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 477,
            nodeId: 10,
            contractId:
              "007511961bed839c435a824b4ecc91c2818ef134ce94a7cb8dc97f15b7b750d17dca1212209aa6d38888645fe74e176b068114101ef5fe349c9ac8a20eeb8b2b4e3ce3878a",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
              },
              owner:
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              amount: "2.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            observers: [],
            createdAt: "2026-12-08T01:10:17.781989Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
      ],
      offset: 477,
      synchronizerId:
        "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
      traceContext: {
        traceparent: "00-725af6e4648b94e8c85567a397d5ecfd-414cea560296cf93-03",
        tracestate: null,
      },
      recordTime: "2026-12-08T01:10:17.828709Z",
      externalTransactionHash: null,
      paidTrafficCost: 0,
      transactionHash: null,
    },
    vaa: "01000000000100f55d465cdb856717015cff4be6972006bc02b4b5ccf3409031293b09463ac25c2a529eefa49a028083a7a8e09cc3c8a6291df58b3ad0a0bde0333f2fe4dd9c82016b1758f9000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006621501688ff7c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0fd2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f00910000000000000000000000000000000000000000000000000006621501688ff700000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd389c0d8c82445f58283c9f03d9f8607619451a1ed9023a8bf35fcb81f001bec8004b0000",
  },
  release: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00be7f03bf4d95d3c5f51aa0aa9ce24e97c92807769663712dc942577176163f2eca121220dc7e5dd2d5c9de9a263e8ff4e57045ee21d5b946adcc6fa6d4b1cfcc064d420f",
            choice: "Release",
            choiceArgument: {
              executor:
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              coreStateCid:
                "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
              replayNodeCid:
                "00117ca22c05aa1dc50639aba0ec418fadc10c45e154646dc3efb5743f29870069ca12122023d1700e56fbb3ff12dfe479155481e9eacd80e153e1f773b81ba699f7a203bf",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "010000000001000c0cfd06610ff460c77ae4bb5b137921211aec82f02f7528907efe1eb940daee3b730d269d9057a47b6e7b061fd2954ebb2a508fe58ad9c29616c7686862468c006b175901000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006621501d7e7dec89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf00910000000000000000000000000000000000000000000000000006621501d7e7de00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd389c0d8c82445f58283c9f03d9f8607619451a1ed9023a8bf35fcb81f001bec8004b0000",
              },
              recipient:
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ledgerCid:
                "003105e44cba82238bccf090913cf121438b538876dd7e69a4df7944895670413cca121220e80be7a3d38bc162e5af5140df4cb2643bde9291e35916c1498e04d50f9e2972",
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "0029408d3711c369f2804d97679117c683dc4bf4a98364270df1a591ca1e37a5d0ca1212202db53367357d417752c9560936fecd565c7a74cfc945586b199f95a27cf26477",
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
        "ntt-private-redeem-1b8ceb3e96015f8dbf629f0109a7d7a7e15b28b158e57bf3711480fad6b902cf",
      actAs: [
        "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
      ],
      disclosedContracts: [
        {
          templateId:
            "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00be7f03bf4d95d3c5f51aa0aa9ce24e97c92807769663712dc942577176163f2eca121220dc7e5dd2d5c9de9a263e8ff4e57045ee21d5b946adcc6fa6d4b1cfcc064d420f",
          createdEventBlob:
            "CgMyLjES0wwKRQC+fwO/TZXTxfUaoKqc4k6XySgHdpZjcS3JQldxdhY/LsoSEiDcfl3S1cnemiY+j/TlcEXuIdW5Rq3Mb6bUsc/MBk1CDxIDbnR0GmYKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6ZDIwYjI1ZjJkNGZjMmFmMzgyOGZiYjc5OGE4MTJhNThjMDRlNjA1NTRkOGM3NWJjMmU3YjAzMjg1OGU2NTIxNAprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKYwphOl9TZGtOdHRDdXN0b2R5LXM2LWM4MTJhNzZkOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDFhY2IxYzBkZTJiOGUyZDgwZmEzYTAzMTFkOTc0MzZjOWIyNzJjM2YyYWM4ZDc0ODg0M2E1NTVhODU5MWI4YmYKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKDwoNQgtzZGstbG9jay1zNgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkA0ZDBlMzc3ODE0NTBlYjE4MGFhYTA2MjY1ZDc0NzkzOTZkNDRjMTgyMzIzODIxODhiZDRhMWRjMTFkY2Q2ZDk5CtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQBVhObYSDLXHRSckgTggE/I/NzdigSQ6d1dtiOXoKY2lMoSEiA607TVlOLvsAypK1equpBwd0uAQ39VgZScuLYFQqefKgoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NCpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ5ee/sABViBgBCKgomCiQIARIgiJaVcWxLIU0yMmxQ53VpiXTnxFSoTnnaTYt8NVgo7eAQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
          createdEventBlob:
            "CgMyLjESowkKRQDMGyjaA4A4QRcTFq/0gvrPiqOMJAfC0gDxaiRV2s2BGsoSEiDlJy5zU9WPbjFs1lp4v0PrziInHR+yssAZ740xM8ZzvBINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ54vJ3ABViBgBCKgomCiQIARIgcx4hFGLL4jEO8RL0KJyDBffY3JE2Gt9rih92UtccvRkQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
          contractId:
            "00117ca22c05aa1dc50639aba0ec418fadc10c45e154646dc3efb5743f29870069ca12122023d1700e56fbb3ff12dfe479155481e9eacd80e153e1f773b81ba699f7a203bf",
          createdEventBlob:
            "CgMyLjES1QQKRQARfKIsBaodxQY5q6DsQY+twQxF4VRkbcPvtXQ/KYcAacoSEiAj0XAOVvuz/xLf5HkVVIHp6s2A4VPh93O4G6aZ96IDvxINd29ybWhvbGUtY29yZRp4CkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GhxHdWFyZGlhbkdvdmVybmFuY2VSZXBsYXlOb2RlIuQBauEBCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NApICkZCRG50dDpkMjBiMjVmMmQ0ZmMyYWYzODI4ZmJiNzk4YTgxMmE1OGMwNGU2MDU1NGQ4Yzc1YmMyZTdiMDMyODU4ZTY1MjE0ChwKGnIYChJEaWdlc3ROaWJibGVQcmVmaXgSAkIACgoKCGoGCgQKAmIAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0OcpW3wAVYgYAQioKJgokCAESIDsbg8s3numOgIHK9dEwUkcyXGj0ivU2KJ5oLZlN9nbYEB4=",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
        {
          templateId:
            "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "003105e44cba82238bccf090913cf121438b538876dd7e69a4df7944895670413cca121220e80be7a3d38bc162e5af5140df4cb2643bde9291e35916c1498e04d50f9e2972",
          createdEventBlob:
            "CgMyLjES8QUKRQAxBeRMuoIji8zwkJE88SFDi1OIdt1+aaTfeUSJVnBBPMoSEiDoC+ej04vBYuWvUUDfTLJkO96SkeNZFsFJjgTVD54pchIDbnR0GmcKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIpsDapgDCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDFhY2IxYzBkZTJiOGUyZDgwZmEzYTAzMTFkOTc0MzZjOWIyNzJjM2YyYWM4ZDc0ODg0M2E1NTVhODU5MWI4YmYKEAoOMgwxLjUwMDAwMDAwMDAKTQpLWkkKR0pFAGjateWLxk2s8knoMabYil07Fe/3/7GA8fyEk7PYrqRWyhISII1w3Nxm1TFccmDOpTryzliIZ1kDKrQpO3W6xtX2/U1xKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0ORG4zwEVYgYAQioKJgokCAESILcF0BdynELY5D58PT1lWg4orh0ky6Wq/VgLbUljwC7dEB4=",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
          contractId:
            "0068dab5e58bc64dacf249e831a6d88a5d3b15eff7ffb180f1fc8493b3d8aea456ca1212208d70dcdc66d5315c7260cea53af2ce58886759032ab4293b75bac6d5f6fd4d71",
          createdEventBlob:
            "CgMyLjESuAUKRQBo2rXli8ZNrPJJ6DGm2IpdOxXv9/+xgPH8hJOz2K6kVsoSEiCNcNzcZtUxXHJgzqU68s5YiGdZAyq0KTt1usbV9v1NcRINdG9rZW4tY2lwMDA1NhpeCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIEQ29pbhoEQ29pbiKAAmr9AQqDAQqAAWp+CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoPCg1CC3Nkay1sb2NrLXM2CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKEAoOMgwxLjUwMDAwMDAwMDAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0ORG4zwEVYgYAQioKJgokCAESIFhtThoR4QNcYMFHCo+qo/FOvBGS6vtC+SDoZzNTlX04EB4=",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
          createdEventBlob:
            "CgMyLjES0wMKRQBVhObYSDLXHRSckgTggE/I/NzdigSQ6d1dtiOXoKY2lMoSEiA607TVlOLvsAypK1equpBwd0uAQ39VgZScuLYFQqefKhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ58wKmABViBgBCKgomCiQIARIg4jk0h3wVeDUW78kKgKXtXApPO0NV7KEuqnHdeBdFCSoQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "0029408d3711c369f2804d97679117c683dc4bf4a98364270df1a591ca1e37a5d0ca1212202db53367357d417752c9560936fecd565c7a74cfc945586b199f95a27cf26477",
          createdEventBlob:
            "CgMyLjESsQUKRQApQI03EcNp8oBNl2eRF8aD3Ev0qYNkJw3xpZHKHjel0MoSEiAttTNnNX1Bd1LJVgk2/s1WXHp0z8lFWGsZn5WifPJkdxINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIugBauUBCl0KWzpZU2RrVXNlci1zNi0wNWU4YjEwNzo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKDwoNQgtzZGstbG9jay1zNipZU2RrVXNlci1zNi0wNWU4YjEwNzo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ5xVkYARViBgBCKgomCiQIARIgSDuNBIus/+zYJMyez3Kwcbyy2CWXG3pAfzM3ZN/XF3MQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
      ],
      synchronizerId:
        "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
      packageIdSelectionPreference: [
        "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970",
      ],
    },
    flowUrl:
      "/v1/flows/release?manager=1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf&digest=1b8ceb3e96015f8dbf629f0109a7d7a7e15b28b158e57bf3711480fad6b902cf&recipient=SdkUser-s6-05e8b107%3A%3A1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
    flow: {
      flow: "release",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00be7f03bf4d95d3c5f51aa0aa9ce24e97c92807769663712dc942577176163f2eca121220dc7e5dd2d5c9de9a263e8ff4e57045ee21d5b946adcc6fa6d4b1cfcc064d420f",
          createdEventBlob:
            "CgMyLjES0wwKRQC+fwO/TZXTxfUaoKqc4k6XySgHdpZjcS3JQldxdhY/LsoSEiDcfl3S1cnemiY+j/TlcEXuIdW5Rq3Mb6bUsc/MBk1CDxIDbnR0GmYKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6ZDIwYjI1ZjJkNGZjMmFmMzgyOGZiYjc5OGE4MTJhNThjMDRlNjA1NTRkOGM3NWJjMmU3YjAzMjg1OGU2NTIxNAprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKYwphOl9TZGtOdHRDdXN0b2R5LXM2LWM4MTJhNzZkOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDFhY2IxYzBkZTJiOGUyZDgwZmEzYTAzMTFkOTc0MzZjOWIyNzJjM2YyYWM4ZDc0ODg0M2E1NTVhODU5MWI4YmYKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKDwoNQgtzZGstbG9jay1zNgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkA0ZDBlMzc3ODE0NTBlYjE4MGFhYTA2MjY1ZDc0NzkzOTZkNDRjMTgyMzIzODIxODhiZDRhMWRjMTFkY2Q2ZDk5CtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQBVhObYSDLXHRSckgTggE/I/NzdigSQ6d1dtiOXoKY2lMoSEiA607TVlOLvsAypK1equpBwd0uAQ39VgZScuLYFQqefKgoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NCpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ5ee/sABViBgBCKgomCiQIARIgiJaVcWxLIU0yMmxQ53VpiXTnxFSoTnnaTYt8NVgo7eAQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            namespace:
              "ntt:d20b25f2d4fc2af3828fbb798a812a58c04e60554d8c75bc2e7b032858e65214",
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            nttCustody:
              "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            reserveCustodian:
              "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            chainId: "75",
            managerId: "1",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf",
            },
            transceiverEmitterId: "1",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              id: "sdk-lock-s6",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "4d0e37781450eb180aaa06265d7479396d44c18232382188bd4a1dc11dcd6d99",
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
                "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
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
            "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
          createdEventBlob:
            "CgMyLjESowkKRQDMGyjaA4A4QRcTFq/0gvrPiqOMJAfC0gDxaiRV2s2BGsoSEiDlJy5zU9WPbjFs1lp4v0PrziInHR+yssAZ740xM8ZzvBINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ54vJ3ABViBgBCKgomCiQIARIgcx4hFGLL4jEO8RL0KJyDBffY3JE2Gt9rih92UtccvRkQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
                "SdkFeeInstrumentAdmin-s6-4f1df03a::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s6-9b3970be::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "covering GuardianGovernanceReplayNode",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
          contractId:
            "00117ca22c05aa1dc50639aba0ec418fadc10c45e154646dc3efb5743f29870069ca12122023d1700e56fbb3ff12dfe479155481e9eacd80e153e1f773b81ba699f7a203bf",
          createdEventBlob:
            "CgMyLjES1QQKRQARfKIsBaodxQY5q6DsQY+twQxF4VRkbcPvtXQ/KYcAacoSEiAj0XAOVvuz/xLf5HkVVIHp6s2A4VPh93O4G6aZ96IDvxINd29ybWhvbGUtY29yZRp4CkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GhxHdWFyZGlhbkdvdmVybmFuY2VSZXBsYXlOb2RlIuQBauEBCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NApICkZCRG50dDpkMjBiMjVmMmQ0ZmMyYWYzODI4ZmJiNzk4YTgxMmE1OGMwNGU2MDU1NGQ4Yzc1YmMyZTdiMDMyODU4ZTY1MjE0ChwKGnIYChJEaWdlc3ROaWJibGVQcmVmaXgSAkIACgoKCGoGCgQKAmIAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0OcpW3wAVYgYAQioKJgokCAESIDsbg8s3numOgIHK9dEwUkcyXGj0ivU2KJ5oLZlN9nbYEB4=",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            namespace:
              "ntt:d20b25f2d4fc2af3828fbb798a812a58c04e60554d8c75bc2e7b032858e65214",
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
            "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "003105e44cba82238bccf090913cf121438b538876dd7e69a4df7944895670413cca121220e80be7a3d38bc162e5af5140df4cb2643bde9291e35916c1498e04d50f9e2972",
          createdEventBlob:
            "CgMyLjES8QUKRQAxBeRMuoIji8zwkJE88SFDi1OIdt1+aaTfeUSJVnBBPMoSEiDoC+ej04vBYuWvUUDfTLJkO96SkeNZFsFJjgTVD54pchIDbnR0GmcKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIpsDapgDCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDFhY2IxYzBkZTJiOGUyZDgwZmEzYTAzMTFkOTc0MzZjOWIyNzJjM2YyYWM4ZDc0ODg0M2E1NTVhODU5MWI4YmYKEAoOMgwxLjUwMDAwMDAwMDAKTQpLWkkKR0pFAGjateWLxk2s8knoMabYil07Fe/3/7GA8fyEk7PYrqRWyhISII1w3Nxm1TFccmDOpTryzliIZ1kDKrQpO3W6xtX2/U1xKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0ORG4zwEVYgYAQioKJgokCAESILcF0BdynELY5D58PT1lWg4orh0ky6Wq/VgLbUljwC7dEB4=",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf",
            },
            balance: "1.5000000000",
            custodyHoldingCids: [
              "0068dab5e58bc64dacf249e831a6d88a5d3b15eff7ffb180f1fc8493b3d8aea456ca1212208d70dcdc66d5315c7260cea53af2ce58886759032ab4293b75bac6d5f6fd4d71",
            ],
          },
        },
        {
          role: "tracked custody Holding 0",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
          contractId:
            "0068dab5e58bc64dacf249e831a6d88a5d3b15eff7ffb180f1fc8493b3d8aea456ca1212208d70dcdc66d5315c7260cea53af2ce58886759032ab4293b75bac6d5f6fd4d71",
          createdEventBlob:
            "CgMyLjESuAUKRQBo2rXli8ZNrPJJ6DGm2IpdOxXv9/+xgPH8hJOz2K6kVsoSEiCNcNzcZtUxXHJgzqU68s5YiGdZAyq0KTt1usbV9v1NcRINdG9rZW4tY2lwMDA1NhpeCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIEQ29pbhoEQ29pbiKAAmr9AQqDAQqAAWp+CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoPCg1CC3Nkay1sb2NrLXM2CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKEAoOMgwxLjUwMDAwMDAwMDAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0ORG4zwEVYgYAQioKJgokCAESIFhtThoR4QNcYMFHCo+qo/FOvBGS6vtC+SDoZzNTlX04EB4=",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              id: "sdk-lock-s6",
            },
            owner:
              "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            amount: "1.5000000000",
          },
        },
        {
          role: "committed TransferFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
          createdEventBlob:
            "CgMyLjES0wMKRQBVhObYSDLXHRSckgTggE/I/NzdigSQ6d1dtiOXoKY2lMoSEiA607TVlOLvsAypK1equpBwd0uAQ39VgZScuLYFQqefKhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ58wKmABViBgBCKgomCiQIARIg4jk0h3wVeDUW78kKgKXtXApPO0NV7KEuqnHdeBdFCSoQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          },
        },
        {
          role: "recipient TransferPreapproval",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "0029408d3711c369f2804d97679117c683dc4bf4a98364270df1a591ca1e37a5d0ca1212202db53367357d417752c9560936fecd565c7a74cfc945586b199f95a27cf26477",
          createdEventBlob:
            "CgMyLjESsQUKRQApQI03EcNp8oBNl2eRF8aD3Ev0qYNkJw3xpZHKHjel0MoSEiAttTNnNX1Bd1LJVgk2/s1WXHp0z8lFWGsZn5WifPJkdxINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIugBauUBCl0KWzpZU2RrVXNlci1zNi0wNWU4YjEwNzo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKDwoNQgtzZGstbG9jay1zNipZU2RrVXNlci1zNi0wNWU4YjEwNzo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ5xVkYARViBgBCKgomCiQIARIgSDuNBIus/+zYJMyez3Kwcbyy2CWXG3pAfzM3ZN/XF3MQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            owner:
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              id: "sdk-lock-s6",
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
            "1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf",
          contractId:
            "00be7f03bf4d95d3c5f51aa0aa9ce24e97c92807769663712dc942577176163f2eca121220dc7e5dd2d5c9de9a263e8ff4e57045ee21d5b946adcc6fa6d4b1cfcc064d420f",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            id: "sdk-lock-s6",
          },
          reserveCustodian:
            "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
            "5cc5457e70904b9dc53ba45655f1836f4495f88276257b2a5e1749202d36fc6c",
          contractId:
            "000d745e0d4902d1d5fd2a5eead24bbfef2dfcdee85e0ce32f05af2f5650ee5ad5ca121220cc48fb7c29d1b532a7ec5874d4ed5a34aa4dbc51fddd2629434d07b50bc4a4bc",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            id: "sdk-owned-s6",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
            "d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f",
          contractId:
            "0062e88cc4d0a76874e0cf37e8aae9a6b416bb66b85b6b9c004876b816c47654ecca121220ec35d84c81a6270426e491635388aacd216aa6f8b6a69e1e31dd7076bd1cd589",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
          },
          reserveCustodian:
            "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
              offset: 481,
              nodeId: 6,
              contractId:
                "00e3f1e148fd13883d6ba82627e0e500ae8d111bf8e4277d07634101366e6072caca12122002540d13349999f74e693b91ae1d7f850b27e1328eadd93fcf00547a59f486d7",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                  id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
                },
                owner:
                  "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
                      "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                      id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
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
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ],
              signatories: [
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ],
              observers: [],
              createdAt: "2026-12-08T01:10:23.983759Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI5QUSBEwpfcM=",
      },
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 484,
              nodeId: 7,
              contractId:
                "005d93be5b80aaa407ee881a64e214bc7eb8c0076b8cc723b1b4b2e9d890bdc0fdca121220f8451cc9bbd5764f71f0875b22c955c2d285a4e767cad00810bda6002ab40a55",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                  id: "sdk-lock-s6",
                },
                owner:
                  "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
                      "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                      id: "sdk-lock-s6",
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
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ],
              signatories: [
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ],
              observers: [],
              createdAt: "2026-12-08T01:10:24.489489Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI7QUSBEwpfcM=",
      },
    ],
    transaction: {
      updateId:
        "12209ba27b76a0846a59ec7095b6d89f42323eb3645fbd7248082c37c67cae4eaf3b",
      commandId:
        "ntt-private-redeem-1b8ceb3e96015f8dbf629f0109a7d7a7e15b28b158e57bf3711480fad6b902cf",
      workflowId: "",
      effectiveAt: "2026-12-08T01:10:30.688524Z",
      events: [
        {
          ExercisedEvent: {
            offset: 488,
            nodeId: 0,
            contractId:
              "00be7f03bf4d95d3c5f51aa0aa9ce24e97c92807769663712dc942577176163f2eca121220dc7e5dd2d5c9de9a263e8ff4e57045ee21d5b946adcc6fa6d4b1cfcc064d420f",
            templateId:
              "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Release",
            choiceArgument: {
              executor:
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              coreStateCid:
                "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
              replayNodeCid:
                "00117ca22c05aa1dc50639aba0ec418fadc10c45e154646dc3efb5743f29870069ca12122023d1700e56fbb3ff12dfe479155481e9eacd80e153e1f773b81ba699f7a203bf",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "010000000001000c0cfd06610ff460c77ae4bb5b137921211aec82f02f7528907efe1eb940daee3b730d269d9057a47b6e7b061fd2954ebb2a508fe58ad9c29616c7686862468c006b175901000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006621501d7e7dec89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf00910000000000000000000000000000000000000000000000000006621501d7e7de00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd389c0d8c82445f58283c9f03d9f8607619451a1ed9023a8bf35fcb81f001bec8004b0000",
              },
              recipient:
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ledgerCid:
                "003105e44cba82238bccf090913cf121438b538876dd7e69a4df7944895670413cca121220e80be7a3d38bc162e5af5140df4cb2643bde9291e35916c1498e04d50f9e2972",
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "0029408d3711c369f2804d97679117c683dc4bf4a98364270df1a591ca1e37a5d0ca1212202db53367357d417752c9560936fecd565c7a74cfc945586b199f95a27cf26477",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            lastDescendantNodeId: 18,
            exerciseResult: {
              _1: "006e557c0db4813960194f2d5a3b1b436757529147b55e517f42a61ebc07501e9aca121220eb9529ee655b819567a8ee386f30daa267e025aa829b6f154d5f77485024cd07",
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
                    "389c0d8c82445f58283c9f03d9f8607619451a1ed9023a8bf35fcb81f001bec8",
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
            offset: 488,
            nodeId: 2,
            contractId:
              "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            },
            actingParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            lastDescendantNodeId: 2,
            exerciseResult:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 488,
            nodeId: 3,
            contractId:
              "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "VerifyAndConsumeGuardianGovernanceVAA",
            choiceArgument: {
              encodedVAA: {
                tag: "EncodedVaa",
                value:
                  "010000000001000c0cfd06610ff460c77ae4bb5b137921211aec82f02f7528907efe1eb940daee3b730d269d9057a47b6e7b061fd2954ebb2a508fe58ad9c29616c7686862468c006b175901000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006621501d7e7dec89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf00910000000000000000000000000000000000000000000000000006621501d7e7de00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd389c0d8c82445f58283c9f03d9f8607619451a1ed9023a8bf35fcb81f001bec8004b0000",
              },
              namespace:
                "ntt:d20b25f2d4fc2af3828fbb798a812a58c04e60554d8c75bc2e7b032858e65214",
              replayNodeCid:
                "00117ca22c05aa1dc50639aba0ec418fadc10c45e154646dc3efb5743f29870069ca12122023d1700e56fbb3ff12dfe479155481e9eacd80e153e1f773b81ba699f7a203bf",
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
                        "0c0cfd06610ff460c77ae4bb5b137921211aec82f02f7528907efe1eb940daee",
                    },
                    s: {
                      tag: "EcdsaSignatureS",
                      value:
                        "3b730d269d9057a47b6e7b061fd2954ebb2a508fe58ad9c29616c7686862468c",
                    },
                    v: "0",
                  },
                ],
                timestamp: "1796692225",
                nonce: "0",
                emitterChain: "2",
                emitterAddress: {
                  tag: "EmitterAddress",
                  value:
                    "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                },
                sequence: {
                  tag: "VaaSequence",
                  value: "0006621501d7e7de",
                },
                consistencyLevel: "200",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf00910000000000000000000000000000000000000000000000000006621501d7e7de00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd389c0d8c82445f58283c9f03d9f8607619451a1ed9023a8bf35fcb81f001bec8004b0000",
                },
                body: {
                  tag: "HexBytes",
                  value:
                    "6b175901000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006621501d7e7dec89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf00910000000000000000000000000000000000000000000000000006621501d7e7de00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd389c0d8c82445f58283c9f03d9f8607619451a1ed9023a8bf35fcb81f001bec8004b0000",
                },
                hash: {
                  tag: "VaaDigest",
                  value:
                    "1b8ceb3e96015f8dbf629f0109a7d7a7e15b28b158e57bf3711480fad6b902cf",
                },
              },
              _2: "005cb5eae8512d522fc790d9d84ad86f6968a1b1de6da4985aa9f9cd69f542f705ca1212209af6412952f672f3f3aa266ef03be18307b151b4c5f99028d2b7095baeff7906",
            },
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 488,
            nodeId: 5,
            contractId:
              "00117ca22c05aa1dc50639aba0ec418fadc10c45e154646dc3efb5743f29870069ca12122023d1700e56fbb3ff12dfe479155481e9eacd80e153e1f773b81ba699f7a203bf",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
            interfaceId: null,
            choice: "ConsumeGuardianGovernanceDigest",
            choiceArgument: {
              digest: {
                tag: "VaaDigest",
                value:
                  "1b8ceb3e96015f8dbf629f0109a7d7a7e15b28b158e57bf3711480fad6b902cf",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            lastDescendantNodeId: 6,
            exerciseResult:
              "005cb5eae8512d522fc790d9d84ad86f6968a1b1de6da4985aa9f9cd69f542f705ca1212209af6412952f672f3f3aa266ef03be18307b151b4c5f99028d2b7095baeff7906",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 488,
            nodeId: 6,
            contractId:
              "005cb5eae8512d522fc790d9d84ad86f6968a1b1de6da4985aa9f9cd69f542f705ca1212209af6412952f672f3f3aa266ef03be18307b151b4c5f99028d2b7095baeff7906",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              namespace:
                "ntt:d20b25f2d4fc2af3828fbb798a812a58c04e60554d8c75bc2e7b032858e65214",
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
                        "1b8ceb3e96015f8dbf629f0109a7d7a7e15b28b158e57bf3711480fad6b902cf",
                    },
                    {},
                  ],
                ],
              },
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            observers: [],
            createdAt: "2026-12-08T01:10:30.688524Z",
            packageName: "wormhole-core",
            representativePackageId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 488,
            nodeId: 10,
            contractId:
              "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "55ba4deb0ad4662c4168b39859738a0e91388d252286480c7331b3f71a517281:Splice.Api.Token.TransferInstructionV1:TransferFactory",
            choice: "TransferFactory_Transfer",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              transfer: {
                sender:
                  "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                receiver:
                  "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                amount: "0.5000000000",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                  id: "sdk-lock-s6",
                },
                requestedAt: "2026-12-08T01:10:30.688524Z",
                executeBefore: "2026-12-09T01:10:30.688524Z",
                inputHoldingCids: [
                  "0068dab5e58bc64dacf249e831a6d88a5d3b15eff7ffb180f1fc8493b3d8aea456ca1212208d70dcdc66d5315c7260cea53af2ce58886759032ab4293b75bac6d5f6fd4d71",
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
                        "0029408d3711c369f2804d97679117c683dc4bf4a98364270df1a591ca1e37a5d0ca1212202db53367357d417752c9560936fecd565c7a74cfc945586b199f95a27cf26477",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            lastDescendantNodeId: 15,
            exerciseResult: {
              output: {
                tag: "TransferInstructionResult_Completed",
                value: {
                  receiverHoldingCids: [
                    "00906a5b002f62756659ea1c846b6b653098c256147ab9ae1edd30397474f012a8ca121220c8e34d0775044378093f91c9f087111b4c89482431613750a37fe6bbbaaf3dcb",
                  ],
                },
              },
              senderChangeCids: [
                "000c5bf90bf5da08f4fc4e2ad6d3eefff4ce66a68b81908604557324378d2da777ca1212207b75770667093a264a6e717015de0b0cd4927acbf2f0a7aa3a2ad73e5bde656f",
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
            offset: 488,
            nodeId: 12,
            contractId:
              "0068dab5e58bc64dacf249e831a6d88a5d3b15eff7ffb180f1fc8493b3d8aea456ca1212208d70dcdc66d5315c7260cea53af2ce58886759032ab4293b75bac6d5f6fd4d71",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            interfaceId:
              "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
            choice: "Archive",
            choiceArgument: {},
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
            offset: 488,
            nodeId: 13,
            contractId:
              "000c5bf90bf5da08f4fc4e2ad6d3eefff4ce66a68b81908604557324378d2da777ca1212207b75770667093a264a6e717015de0b0cd4927acbf2f0a7aa3a2ad73e5bde656f",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                id: "sdk-lock-s6",
              },
              owner:
                "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              amount: "1.0000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            observers: [],
            createdAt: "2026-12-08T01:10:30.688524Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 488,
            nodeId: 14,
            contractId:
              "0029408d3711c369f2804d97679117c683dc4bf4a98364270df1a591ca1e37a5d0ca1212202db53367357d417752c9560936fecd565c7a74cfc945586b199f95a27cf26477",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
            interfaceId: null,
            choice: "TransferPreapproval_Receive",
            choiceArgument: {
              receiver:
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              amount: "0.5000000000",
              expectedInstrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                id: "sdk-lock-s6",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            lastDescendantNodeId: 15,
            exerciseResult:
              "00906a5b002f62756659ea1c846b6b653098c256147ab9ae1edd30397474f012a8ca121220c8e34d0775044378093f91c9f087111b4c89482431613750a37fe6bbbaaf3dcb",
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 488,
            nodeId: 15,
            contractId:
              "00906a5b002f62756659ea1c846b6b653098c256147ab9ae1edd30397474f012a8ca121220c8e34d0775044378093f91c9f087111b4c89482431613750a37fe6bbbaaf3dcb",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                id: "sdk-lock-s6",
              },
              owner:
                "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              amount: "0.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            observers: [],
            createdAt: "2026-12-08T01:10:30.688524Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
        {
          ExercisedEvent: {
            offset: 488,
            nodeId: 17,
            contractId:
              "003105e44cba82238bccf090913cf121438b538876dd7e69a4df7944895670413cca121220e80be7a3d38bc162e5af5140df4cb2643bde9291e35916c1498e04d50f9e2972",
            templateId:
              "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Ledger:LockedLedger",
            interfaceId: null,
            choice: "Debit",
            choiceArgument: {
              amount: "0.5000000000",
              newCustodyHoldingCids: [
                "000c5bf90bf5da08f4fc4e2ad6d3eefff4ce66a68b81908604557324378d2da777ca1212207b75770667093a264a6e717015de0b0cd4927acbf2f0a7aa3a2ad73e5bde656f",
              ],
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            lastDescendantNodeId: 18,
            exerciseResult:
              "006e557c0db4813960194f2d5a3b1b436757529147b55e517f42a61ebc07501e9aca121220eb9529ee655b819567a8ee386f30daa267e025aa829b6f154d5f77485024cd07",
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 488,
            nodeId: 18,
            contractId:
              "006e557c0db4813960194f2d5a3b1b436757529147b55e517f42a61ebc07501e9aca121220eb9529ee655b819567a8ee386f30daa267e025aa829b6f154d5f77485024cd07",
            templateId:
              "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Ledger:LockedLedger",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              admin:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf",
              },
              balance: "1.0000000000",
              custodyHoldingCids: [
                "000c5bf90bf5da08f4fc4e2ad6d3eefff4ce66a68b81908604557324378d2da777ca1212207b75770667093a264a6e717015de0b0cd4927acbf2f0a7aa3a2ad73e5bde656f",
              ],
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            ],
            observers: [],
            createdAt: "2026-12-08T01:10:30.688524Z",
            packageName: "ntt",
            representativePackageId:
              "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970",
            acsDelta: false,
          },
        },
      ],
      offset: 488,
      synchronizerId:
        "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
      traceContext: {
        traceparent: "00-3c480186692b5ad2fb7eee78d8003ee3-328f7c5f4332271f-03",
        tracestate: null,
      },
      recordTime: "2026-12-08T01:10:30.751087Z",
      externalTransactionHash: null,
      paidTrafficCost: 0,
      transactionHash: null,
    },
    vaa: "010000000001000c0cfd06610ff460c77ae4bb5b137921211aec82f02f7528907efe1eb940daee3b730d269d9057a47b6e7b061fd2954ebb2a508fe58ad9c29616c7686862468c006b175901000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006621501d7e7dec89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf00910000000000000000000000000000000000000000000000000006621501d7e7de00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd389c0d8c82445f58283c9f03d9f8607619451a1ed9023a8bf35fcb81f001bec8004b0000",
  },
  releaseMissingPreapproval: {
    flow: "release",
    disclosures: [
      {
        role: "NttManager",
        templateId:
          "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
        contractId:
          "00be7f03bf4d95d3c5f51aa0aa9ce24e97c92807769663712dc942577176163f2eca121220dc7e5dd2d5c9de9a263e8ff4e57045ee21d5b946adcc6fa6d4b1cfcc064d420f",
        createdEventBlob:
          "CgMyLjES0wwKRQC+fwO/TZXTxfUaoKqc4k6XySgHdpZjcS3JQldxdhY/LsoSEiDcfl3S1cnemiY+j/TlcEXuIdW5Rq3Mb6bUsc/MBk1CDxIDbnR0GmYKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6ZDIwYjI1ZjJkNGZjMmFmMzgyOGZiYjc5OGE4MTJhNThjMDRlNjA1NTRkOGM3NWJjMmU3YjAzMjg1OGU2NTIxNAprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKYwphOl9TZGtOdHRDdXN0b2R5LXM2LWM4MTJhNzZkOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDFhY2IxYzBkZTJiOGUyZDgwZmEzYTAzMTFkOTc0MzZjOWIyNzJjM2YyYWM4ZDc0ODg0M2E1NTVhODU5MWI4YmYKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKDwoNQgtzZGstbG9jay1zNgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkA0ZDBlMzc3ODE0NTBlYjE4MGFhYTA2MjY1ZDc0NzkzOTZkNDRjMTgyMzIzODIxODhiZDRhMWRjMTFkY2Q2ZDk5CtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQBVhObYSDLXHRSckgTggE/I/NzdigSQ6d1dtiOXoKY2lMoSEiA607TVlOLvsAypK1equpBwd0uAQ39VgZScuLYFQqefKgoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NCpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ5ee/sABViBgBCKgomCiQIARIgiJaVcWxLIU0yMmxQ53VpiXTnxFSoTnnaTYt8NVgo7eAQHg==",
        synchronizerId:
          "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        createArgument: {
          namespace:
            "ntt:d20b25f2d4fc2af3828fbb798a812a58c04e60554d8c75bc2e7b032858e65214",
          admin:
            "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          guardianGovernance:
            "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          nttCustody:
            "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          reserveCustodian:
            "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          chainId: "75",
          managerId: "1",
          managerAddress: {
            tag: "NttManagerAddress",
            value:
              "1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf",
          },
          transceiverEmitterId: "1",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            id: "sdk-lock-s6",
          },
          tokenConfig: "LockUnlock",
          tokenDecimals: "10",
          tokenAddress: {
            tag: "UniversalAddress",
            value:
              "4d0e37781450eb180aaa06265d7479396d44c18232382188bd4a1dc11dcd6d99",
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
              "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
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
          "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
        createdEventBlob:
          "CgMyLjESowkKRQDMGyjaA4A4QRcTFq/0gvrPiqOMJAfC0gDxaiRV2s2BGsoSEiDlJy5zU9WPbjFs1lp4v0PrziInHR+yssAZ740xM8ZzvBINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ54vJ3ABViBgBCKgomCiQIARIgcx4hFGLL4jEO8RL0KJyDBffY3JE2Gt9rih92UtccvRkQHg==",
        synchronizerId:
          "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        createArgument: {
          guardianGovernance:
            "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
              "SdkFeeInstrumentAdmin-s6-4f1df03a::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            id: "UNUSED",
          },
          feeRecipient:
            "SdkFeeCustody-s6-9b3970be::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          genesisGuardianSetIndex: "0",
        },
      },
      {
        role: "covering GuardianGovernanceReplayNode",
        templateId:
          "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
        contractId:
          "007bab9429fa6ab8e58d08717161ed28d58911b8b93948a824ee9c5f415ddbe83aca12122033f9cebeb2f65ed69e47020d5660619a5b4b6cad0d1d96e5adb2492f27549311",
        createdEventBlob:
          "CgMyLjESnwYKRQB7q5Qp+mq45Y0IcXFh7SjViRG4uTlIqCTunF9BXdvoOsoSEiAz+c6+svZe1p5HAg1WYGGaW0tsrQ0dluWtskkvJ1STERINd29ybWhvbGUtY29yZRp4CkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GhxHdWFyZGlhbkdvdmVybmFuY2VSZXBsYXlOb2RlIq4DaqsDCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NApICkZCRG50dDpkMjBiMjVmMmQ0ZmMyYWYzODI4ZmJiNzk4YTgxMmE1OGMwNGU2MDU1NGQ4Yzc1YmMyZTdiMDMyODU4ZTY1MjE0ChwKGnIYChJEaWdlc3ROaWJibGVQcmVmaXgSAkIACtMBCtABas0BCsoBCscBYsQBCmAKWnJYChJEaWdlc3ROaWJibGVTdWZmaXgSQkJAMTIxOWFhMjc2YjY1ZjU1NjkzMTM3MTU3Njk5M2FiZGM1ZjkzZWI2NjE2NTMwZTU4ZjA4YzUxNDdlNjk5ZDZlOBICCgAKYApaclgKEkRpZ2VzdE5pYmJsZVN1ZmZpeBJCQkAxYjhjZWIzZTk2MDE1ZjhkYmY2MjlmMDEwOWE3ZDdhN2UxNWIyOGIxNThlNTdiZjM3MTE0ODBmYWQ2YjkwMmNmEgIKACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NDll6eECFWIGAEIqCiYKJAgBEiDrkX+2kvAdQBCndTNI9OpXiivmqoBVo3mT7/RrjIt5PBAe",
        synchronizerId:
          "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        createArgument: {
          guardianGovernance:
            "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          namespace:
            "ntt:d20b25f2d4fc2af3828fbb798a812a58c04e60554d8c75bc2e7b032858e65214",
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
                    "1219aa276b65f556931371576993abdc5f93eb6616530e58f08c5147e699d6e8",
                },
                {},
              ],
              [
                {
                  tag: "DigestNibbleSuffix",
                  value:
                    "1b8ceb3e96015f8dbf629f0109a7d7a7e15b28b158e57bf3711480fad6b902cf",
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
          "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Ledger:LockedLedger",
        contractId:
          "008f96b81a5d4c167b8d2613c98a2fb70ca16059f833c4ae6f90cc67592fef1f9fca121220ec8b329c8a4f58972d902d59ffa91ed4e382882491dfaace2683148feb5092fa",
        createdEventBlob:
          "CgMyLjESqAUKRQCPlrgaXUwWe40mE8mKL7cMoWBZ+DPErm+QzGdZL+8fn8oSEiDsizKcik9Yly2QLVn/qR7U44KIJJHfqs4mgxSP61CS+hIDbnR0GmcKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyItICas8CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDFhY2IxYzBkZTJiOGUyZDgwZmEzYTAzMTFkOTc0MzZjOWIyNzJjM2YyYWM4ZDc0ODg0M2E1NTVhODU5MWI4YmYKEAoOMgwwLjAwMDAwMDAwMDAKBAoCWgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ5ZenhAhViBgBCKgomCiQIARIgqvK2B0IhviC4PkM8NBQlnluT+Cr2Rfp056H4ZSHPjo0QHg==",
        synchronizerId:
          "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        createArgument: {
          guardianGovernance:
            "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          admin:
            "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          managerAddress: {
            tag: "NttManagerAddress",
            value:
              "1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf",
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
          "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
        createdEventBlob:
          "CgMyLjES0wMKRQBVhObYSDLXHRSckgTggE/I/NzdigSQ6d1dtiOXoKY2lMoSEiA607TVlOLvsAypK1equpBwd0uAQ39VgZScuLYFQqefKhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ58wKmABViBgBCKgomCiQIARIg4jk0h3wVeDUW78kKgKXtXApPO0NV7KEuqnHdeBdFCSoQHg==",
        synchronizerId:
          "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        createArgument: {
          admin:
            "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
      "disclosure-service: no DepositPreapproval found for recipient SdkOther-s6-2d0cd0f1::1220369b6d... and this deployment's instrument",
    requestId: "0d5239e013617aec745f40bfefec6d21",
  },
  staleRejection: {
    status: 404,
    body: {
      code: "CONTRACT_NOT_FOUND",
      cause:
        "Contract could not be found with id 008fff06c735a24b7db405f6d78f8bb3848cbc71fd9a37dec10a780f5e2634a7d6ca121220f4924202c50ff8ff1e15710bee719e814f975a66c5adca8d6c6461af41020373",
      correlationId: "8f22be8c-69ff-4a8e-9488-e4da8e746505",
      traceId: "88631cc9e75fb374485cb4ea5e817784",
      context: {
        participant: "'sandbox'",
        category: "11",
        tid: "88631cc9e75fb374485cb4ea5e817784",
        definite_answer: "false",
        commands:
          "{readAs: [], deduplicationPeriod: {duration: 'PT168H'}, submittedAt: '2026-12-08T01:10:55.154669Z', submissionId: '8f22be8c-69ff-4a8e-9488-e4da8e746505', actAs: ['SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954'], commandId: 'ntt-private-send-b11f6e5494146534a60e2a7d2b5147f814268d0d6eefa0f34c31df373b0fc19e', userId: 'ntt-sdk-test', workflowId: }",
      },
      resources: [
        [
          "CONTRACT_ID",
          "008fff06c735a24b7db405f6d78f8bb3848cbc71fd9a37dec10a780f5e2634a7d6ca121220f4924202c50ff8ff1e15710bee719e814f975a66c5adca8d6c6461af41020373",
        ],
      ],
      errorCategory: 11,
      grpcCodeValue: 5,
      retryInfo: null,
      definiteAnswer: null,
    },
  },
  mintDuplicateError:
    '{"code":"DUPLICATE_COMMAND","cause":"Command submission already exists.","correlationId":null,"traceId":"8e0823caf98036ad15045227bbd14742","context":{"participant":"sandbox","changeId":"ChangeId(ntt-sdk-test,ntt-private-redeem-2fa634af9f5364b1f1f93f7e7825812940d2303729a1403a362f678b4a57b1bf,Set(SdkUser-s6-05e8b107::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954))","completion_offset":"477","accepted":"true","psid":"synchronizer-1::12208d43de3b...::37-0","category":"10","tid":"8e0823caf98036ad15045227bbd14742","definite_answer":"true","existingSubmissionId":"Some(53875e7d-066c-4c00-9be7-5dd0729e2585)"},"resources":[],"errorCategory":10,"grpcCodeValue":6,"retryInfo":null,"definiteAnswer":null}',
  mintReplayError:
    '{"code":"DAML_FAILURE","cause":"Interpretation error: Error: User failure: UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed (error category 9): digest already consumed","correlationId":"070e0132-afa7-41a8-904d-ca9b3048f7cf","traceId":"17164632cfa62282de2fa216c6db46c7","context":{"participant":"\'sandbox\'","error_id":"UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed","exercise_trace":"    in choice 1c9e2ffa:Wormhole.Core.Replay:GuardianGovernanceReplayNode:ConsumeGuardianGovernanceDigest on contract 0026dcb71f (#4)\\n    in choice 1c9e2ffa:Wormhole.Core.State:CoreState:VerifyAndConsumeGuardianGovernanceVAA on contract 00cc1b28da (#2)\\n    in choice 7cdf5682:Wormhole.Ntt.Manager:NttManager:Mint on contract 0062e88cc4 (#0)\\n    in exercise command 7cdf5682:Wormhole.Ntt.Manager:NttManager:Mint on contract 0062e88cc4.\\n","category":"9","tid":"17164632cfa62282de2fa216c6db46c7","definite_answer":"false","commands":"{readAs: [], deduplicationPeriod: {duration: \'PT168H\'}, submittedAt: \'2026-12-08T01:10:23.872481Z\', submissionId: \'070e0132-afa7-41a8-904d-ca9b3048f7cf\', actAs: [\'SdkOther-s6-2d0cd0f1::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954\'], commandId: \'ntt-private-redeem-2fa634af9f5364b1f1f93f7e7825812940d2303729a1403a362f678b4a57b1bf\', userId: \'ntt-sdk-test\', workflowId: }"},"resources":[],"errorCategory":9,"grpcCodeValue":9,"retryInfo":null,"definiteAnswer":null}',
  releaseReplayError:
    '{"code":"DAML_FAILURE","cause":"Interpretation error: Error: User failure: UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed (error category 9): digest already consumed","correlationId":"76dd1faa-8324-4251-8c94-dde052166bd0","traceId":"01dbc94d50ab4e99453d0f28148f6e10","context":{"participant":"\'sandbox\'","error_id":"UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed","exercise_trace":"    in choice 1c9e2ffa:Wormhole.Core.Replay:GuardianGovernanceReplayNode:ConsumeGuardianGovernanceDigest on contract 005cb5eae8 (#5)\\n    in choice 1c9e2ffa:Wormhole.Core.State:CoreState:VerifyAndConsumeGuardianGovernanceVAA on contract 00cc1b28da (#3)\\n    in choice 7cdf5682:Wormhole.Ntt.Manager:NttManager:Release on contract 00be7f03bf (#0)\\n    in exercise command 7cdf5682:Wormhole.Ntt.Manager:NttManager:Release on contract 00be7f03bf.\\n","category":"9","tid":"01dbc94d50ab4e99453d0f28148f6e10","definite_answer":"false","commands":"{readAs: [], deduplicationPeriod: {duration: \'PT168H\'}, submittedAt: \'2026-12-08T01:10:36.738368Z\', submissionId: \'76dd1faa-8324-4251-8c94-dde052166bd0\', actAs: [\'SdkOther-s6-2d0cd0f1::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954\'], commandId: \'ntt-private-redeem-1b8ceb3e96015f8dbf629f0109a7d7a7e15b28b158e57bf3711480fad6b902cf\', userId: \'ntt-sdk-test\', workflowId: }"},"resources":[],"errorCategory":9,"grpcCodeValue":9,"retryInfo":null,"definiteAnswer":null}',
  releaseBelowLedger: {
    vaa: "010000000001006014090003e7c7f6125a8233411486e551b333388dd7be644359a411be3d78772962c75ed796dad32463a799f9eb74fd330904c0fb133425cc59858b618666bd016b175912000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006621502e1594fc89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f1acb1c0de2b8e2d80fa3a0311d97436c9b272c3f2ac8d748843a555a8591b8bf00910000000000000000000000000000000000000000000000000006621502e1594f00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000005f5e10000000000000000000000000000000000000000000000000000000000000000dd389c0d8c82445f58283c9f03d9f8607619451a1ed9023a8bf35fcb81f001bec8004b0000",
    replayError:
      '{"code":"DAML_FAILURE","cause":"Interpretation error: Error: User failure: UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed (error category 9): digest already consumed","correlationId":"9e321d26-6bd6-48b2-9954-ae4313a9a9eb","traceId":"b7b51c0dff7bb9f1402dfa74ea7a4ebf","context":{"participant":"\'sandbox\'","error_id":"UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed","exercise_trace":"    in choice 1c9e2ffa:Wormhole.Core.Replay:GuardianGovernanceReplayNode:ConsumeGuardianGovernanceDigest on contract 007bab9429 (#5)\\n    in choice 1c9e2ffa:Wormhole.Core.State:CoreState:VerifyAndConsumeGuardianGovernanceVAA on contract 00cc1b28da (#3)\\n    in choice 7cdf5682:Wormhole.Ntt.Manager:NttManager:Release on contract 00be7f03bf (#0)\\n    in exercise command 7cdf5682:Wormhole.Ntt.Manager:NttManager:Release on contract 00be7f03bf.\\n","category":"9","tid":"b7b51c0dff7bb9f1402dfa74ea7a4ebf","definite_answer":"false","commands":"{readAs: [], deduplicationPeriod: {duration: \'PT168H\'}, submittedAt: \'2026-12-08T01:10:48.432563Z\', submissionId: \'9e321d26-6bd6-48b2-9954-ae4313a9a9eb\', actAs: [\'SdkOther-s6-2d0cd0f1::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954\'], commandId: \'ntt-private-redeem-1219aa276b65f556931371576993abdc5f93eb6616530e58f08c5147e699d6e8\', userId: \'ntt-sdk-test\', workflowId: }"},"resources":[],"errorCategory":9,"grpcCodeValue":9,"retryInfo":null,"definiteAnswer":null}',
  },
  executed: {
    vaa: "010000000001003a2b05afae7cb6621962bd1690ab8bfc6e7e1fcf52f1c7682a2b569cfca27c95617579daea834a18fe4711ace8f298576972c254758e5b7fe67f483e15c6796d006b175925000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00066215040029c8c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0fd2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f009100000000000000000000000000000000000000000000000000066215040029c800000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000005f5e10000000000000000000000000000000000000000000000000000000000000000dd389c0d8c82445f58283c9f03d9f8607619451a1ed9023a8bf35fcb81f001bec8004b0000",
    before: {
      flowUrl:
        "/v1/flows/set-peer?manager=d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f&digest=b081038fe8710073348cfe37563747fd6e4ad7a51b89d7f348803eb634f25ed0",
      flow: {
        flow: "set-peer",
        disclosures: [
          {
            role: "NttManager",
            templateId:
              "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "0062e88cc4d0a76874e0cf37e8aae9a6b416bb66b85b6b9c004876b816c47654ecca121220ec35d84c81a6270426e491635388aacd216aa6f8b6a69e1e31dd7076bd1cd589",
            createdEventBlob:
              "CgMyLjES6g0KRQBi6IzE0KdodODPN+iq6aa0FrtmuFtrnABIdrgWxHZU7MoSEiDsNdhMgaYnBCbkkWNTiKrNIWqm+Lamnh4x3XB2vRzViRIDbnR0GmYKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6YTdhZDJiYTVjNjg0MzhiYjA2MWRkZTkxZGQwODZiMWE4MWFjOWQ2NWM1MjdhODZjNzY5NTlhYzM5ZGQ2YjQxNApiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZDJiNDI3MGE4ZjllZGFjMjE1MjUyODRlNTlmMDU3NjExNjNjNmQ1NDdkZmVkYzEyNGFjNjdhMGJmNTBmZjEzZgoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKUQpPQk13b3JtaG9sZS1udHQ6NjAyM2I4ODdlY2I4MTc2MWQzMjQ0MjE1YTJkNWQwMWE1MTc4N2I4ODNkNTAwZGQxODgwMjQwMzZkYjBjMTk4YQoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAZWIzODY5M2FjYzk4OGE2ZjY5YjhiNzcxMGVmODc2Y2NlNDM0OWRlZmU1NmRhMDM1NGU1M2NkZTIzMzUwMzA5YQrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAVYTm2Egy1x0UnJIE4IBPyPzc3YoEkOndXbYjl6CmNpTKEhIgOtO01ZTi77AMqStXqrqQcHdLgEN/VYGUnLi2BUKnnyoKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0OehiyQAVYgYAQioKJgokCAESIMVZUm6AlK7JZN7Rl71UlOY5RRP4SbyOzZW4OLrUOPxgEB4=",
            synchronizerId:
              "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
            createArgument: {
              namespace:
                "ntt:a7ad2ba5c68438bb061dde91dd086b1a81ac9d65c527a86c76959ac39dd6b414",
              admin:
                "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              nttCustody:
                "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              reserveCustodian:
                "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              chainId: "75",
              managerId: "0",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f",
              },
              transceiverEmitterId: "0",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
              },
              tokenConfig: "BurnMint",
              tokenDecimals: "8",
              tokenAddress: {
                tag: "UniversalAddress",
                value:
                  "eb38693acc988a6f69b8b7710ef876cce4349defe56da0354e53cde23350309a",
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
                  "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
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
              "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
            createdEventBlob:
              "CgMyLjESowkKRQDMGyjaA4A4QRcTFq/0gvrPiqOMJAfC0gDxaiRV2s2BGsoSEiDlJy5zU9WPbjFs1lp4v0PrziInHR+yssAZ740xM8ZzvBINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ54vJ3ABViBgBCKgomCiQIARIgcx4hFGLL4jEO8RL0KJyDBffY3JE2Gt9rih92UtccvRkQHg==",
            synchronizerId:
              "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
                  "SdkFeeInstrumentAdmin-s6-4f1df03a::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                id: "UNUSED",
              },
              feeRecipient:
                "SdkFeeCustody-s6-9b3970be::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              genesisGuardianSetIndex: "0",
            },
          },
          {
            role: "transceiver Emitter",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
            contractId:
              "0042f50d079d179c65d20a3ba5c173a8df273123c787caca5cbf97c884e052e470ca12122062e48f792d3f60070d8e3b65ee7363a1d564c5ea35d128a4eaf809c3c5658755",
            createdEventBlob:
              "CgMyLjESngUKRQBC9Q0HnRecZdIKO6XBc6jfJzEjx4fKyly/l8iE4FLkcMoSEiBi5I95LT9gBw2OO2Xuc2Oh1WTF6jXRKKTq+AnDxWWHVRINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAN2MwODczYmJlMzY1ZWUzZjI0ZGU1M2QwZTE1ZjNjMmMyMzAzMzhmNzA1OGI3M2EwZDEwODliZWFjYmZlZWM5ZAoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NDmPAMgBFWIGAEIqCiYKJAgBEiC4oJ/cqWA3isIq1/ehJhFQd9GkTTvO8jW3/NrJsXU7+BAe",
            synchronizerId:
              "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              owner:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              emitterId: "0",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "7c0873bbe365ee3f24de53d0e15f3c2c230338f7058b73a0d1089beacbfeec9d",
              },
              sequence: "3",
            },
          },
          {
            role: "covering GuardianGovernanceReplayNode",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
            contractId:
              "0026dcb71f4c8463a293c2b2d0527bf0bcc7e7473fac03a050a90776702fbda62eca1212209f2a307d429761295a4d3dd695f29a2e26848c677af43cd2af1fe550c25f9f98",
            createdEventBlob:
              "CgMyLjEStwUKRQAm3LcfTIRjopPCstBSe/C8x+dHP6wDoFCpB3ZwL72mLsoSEiCfKjB9QpdhKVpNPdaV8pouJoSMZ3r0PNKvH+VQwl+fmBINd29ybWhvbGUtY29yZRp4CkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GhxHdWFyZGlhbkdvdmVybmFuY2VSZXBsYXlOb2RlIsYCasMCCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NApICkZCRG50dDphN2FkMmJhNWM2ODQzOGJiMDYxZGRlOTFkZDA4NmIxYTgxYWM5ZDY1YzUyN2E4NmM3Njk1OWFjMzlkZDZiNDE0ChwKGnIYChJEaWdlc3ROaWJibGVQcmVmaXgSAkIACmwKampoCmYKZGJiCmAKWnJYChJEaWdlc3ROaWJibGVTdWZmaXgSQkJAMmZhNjM0YWY5ZjUzNjRiMWYxZjkzZjdlNzgyNTgxMjk0MGQyMzAzNzI5YTE0MDNhMzYyZjY3OGI0YTU3YjFiZhICCgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ55V5pARViBgBCKgomCiQIARIgl7gWaLiGwWuoZCFlPh6b3mIvQOngt7TMbkX6zO1bSl4QHg==",
            synchronizerId:
              "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              namespace:
                "ntt:a7ad2ba5c68438bb061dde91dd086b1a81ac9d65c527a86c76959ac39dd6b414",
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
                        "2fa634af9f5364b1f1f93f7e7825812940d2303729a1403a362f678b4a57b1bf",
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
        "/v1/flows/set-peer?manager=d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f&digest=b081038fe8710073348cfe37563747fd6e4ad7a51b89d7f348803eb634f25ed0",
      flow: {
        flow: "set-peer",
        disclosures: [
          {
            role: "NttManager",
            templateId:
              "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "0062e88cc4d0a76874e0cf37e8aae9a6b416bb66b85b6b9c004876b816c47654ecca121220ec35d84c81a6270426e491635388aacd216aa6f8b6a69e1e31dd7076bd1cd589",
            createdEventBlob:
              "CgMyLjES6g0KRQBi6IzE0KdodODPN+iq6aa0FrtmuFtrnABIdrgWxHZU7MoSEiDsNdhMgaYnBCbkkWNTiKrNIWqm+Lamnh4x3XB2vRzViRIDbnR0GmYKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6YTdhZDJiYTVjNjg0MzhiYjA2MWRkZTkxZGQwODZiMWE4MWFjOWQ2NWM1MjdhODZjNzY5NTlhYzM5ZGQ2YjQxNApiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZDJiNDI3MGE4ZjllZGFjMjE1MjUyODRlNTlmMDU3NjExNjNjNmQ1NDdkZmVkYzEyNGFjNjdhMGJmNTBmZjEzZgoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKUQpPQk13b3JtaG9sZS1udHQ6NjAyM2I4ODdlY2I4MTc2MWQzMjQ0MjE1YTJkNWQwMWE1MTc4N2I4ODNkNTAwZGQxODgwMjQwMzZkYjBjMTk4YQoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAZWIzODY5M2FjYzk4OGE2ZjY5YjhiNzcxMGVmODc2Y2NlNDM0OWRlZmU1NmRhMDM1NGU1M2NkZTIzMzUwMzA5YQrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAVYTm2Egy1x0UnJIE4IBPyPzc3YoEkOndXbYjl6CmNpTKEhIgOtO01ZTi77AMqStXqrqQcHdLgEN/VYGUnLi2BUKnnyoKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0OehiyQAVYgYAQioKJgokCAESIMVZUm6AlK7JZN7Rl71UlOY5RRP4SbyOzZW4OLrUOPxgEB4=",
            synchronizerId:
              "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
            createArgument: {
              namespace:
                "ntt:a7ad2ba5c68438bb061dde91dd086b1a81ac9d65c527a86c76959ac39dd6b414",
              admin:
                "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              nttCustody:
                "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              reserveCustodian:
                "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              chainId: "75",
              managerId: "0",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f",
              },
              transceiverEmitterId: "0",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
              },
              tokenConfig: "BurnMint",
              tokenDecimals: "8",
              tokenAddress: {
                tag: "UniversalAddress",
                value:
                  "eb38693acc988a6f69b8b7710ef876cce4349defe56da0354e53cde23350309a",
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
                  "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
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
              "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
            createdEventBlob:
              "CgMyLjESowkKRQDMGyjaA4A4QRcTFq/0gvrPiqOMJAfC0gDxaiRV2s2BGsoSEiDlJy5zU9WPbjFs1lp4v0PrziInHR+yssAZ740xM8ZzvBINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ54vJ3ABViBgBCKgomCiQIARIgcx4hFGLL4jEO8RL0KJyDBffY3JE2Gt9rih92UtccvRkQHg==",
            synchronizerId:
              "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
                  "SdkFeeInstrumentAdmin-s6-4f1df03a::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                id: "UNUSED",
              },
              feeRecipient:
                "SdkFeeCustody-s6-9b3970be::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              genesisGuardianSetIndex: "0",
            },
          },
          {
            role: "transceiver Emitter",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
            contractId:
              "0042f50d079d179c65d20a3ba5c173a8df273123c787caca5cbf97c884e052e470ca12122062e48f792d3f60070d8e3b65ee7363a1d564c5ea35d128a4eaf809c3c5658755",
            createdEventBlob:
              "CgMyLjESngUKRQBC9Q0HnRecZdIKO6XBc6jfJzEjx4fKyly/l8iE4FLkcMoSEiBi5I95LT9gBw2OO2Xuc2Oh1WTF6jXRKKTq+AnDxWWHVRINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAN2MwODczYmJlMzY1ZWUzZjI0ZGU1M2QwZTE1ZjNjMmMyMzAzMzhmNzA1OGI3M2EwZDEwODliZWFjYmZlZWM5ZAoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NDmPAMgBFWIGAEIqCiYKJAgBEiC4oJ/cqWA3isIq1/ehJhFQd9GkTTvO8jW3/NrJsXU7+BAe",
            synchronizerId:
              "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              owner:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              emitterId: "0",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "7c0873bbe365ee3f24de53d0e15f3c2c230338f7058b73a0d1089beacbfeec9d",
              },
              sequence: "3",
            },
          },
          {
            role: "covering GuardianGovernanceReplayNode",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
            contractId:
              "00b269cb70f582c2835be40151384d0613bf185f7e2c726c436bd46e6b91a2ee30ca1212202719d6f16dd07293df5623afbbe2ed26346aabc4bb28e531965d36f51092e505",
            createdEventBlob:
              "CgMyLjESnwYKRQCyactw9YLCg1vkAVE4TQYTvxhffixybENr1G5rkaLuMMoSEiAnGdbxbdByk99WI6+74u0mNGqrxLso5TGWXTb1EJLlBRINd29ybWhvbGUtY29yZRp4CkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GhxHdWFyZGlhbkdvdmVybmFuY2VSZXBsYXlOb2RlIq4DaqsDCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NApICkZCRG50dDphN2FkMmJhNWM2ODQzOGJiMDYxZGRlOTFkZDA4NmIxYTgxYWM5ZDY1YzUyN2E4NmM3Njk1OWFjMzlkZDZiNDE0ChwKGnIYChJEaWdlc3ROaWJibGVQcmVmaXgSAkIACtMBCtABas0BCsoBCscBYsQBCmAKWnJYChJEaWdlc3ROaWJibGVTdWZmaXgSQkJAMmZhNjM0YWY5ZjUzNjRiMWYxZjkzZjdlNzgyNTgxMjk0MGQyMzAzNzI5YTE0MDNhMzYyZjY3OGI0YTU3YjFiZhICCgAKYApaclgKEkRpZ2VzdE5pYmJsZVN1ZmZpeBJCQkBiMDgxMDM4ZmU4NzEwMDczMzQ4Y2ZlMzc1NjM3NDdmZDZlNGFkN2E1MWI4OWQ3ZjM0ODgwM2ViNjM0ZjI1ZWQwEgIKACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NDm99wAEFWIGAEIqCiYKJAgBEiBkIxYBptOfLEFV7OU2VDB8V7KjVslmVySs3TAUIpuq0RAe",
            synchronizerId:
              "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              namespace:
                "ntt:a7ad2ba5c68438bb061dde91dd086b1a81ac9d65c527a86c76959ac39dd6b414",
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
                        "2fa634af9f5364b1f1f93f7e7825812940d2303729a1403a362f678b4a57b1bf",
                    },
                    {},
                  ],
                  [
                    {
                      tag: "DigestNibbleSuffix",
                      value:
                        "b081038fe8710073348cfe37563747fd6e4ad7a51b89d7f348803eb634f25ed0",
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
              "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "0062e88cc4d0a76874e0cf37e8aae9a6b416bb66b85b6b9c004876b816c47654ecca121220ec35d84c81a6270426e491635388aacd216aa6f8b6a69e1e31dd7076bd1cd589",
            choice: "SetPaused",
            choiceArgument: {
              newPaused: true,
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-f4de43d1d8900dfebdfc99924adcd03622c21d9a1cee94c03265c1e502bcb4f4",
      actAs: [
        "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
      ],
      disclosedContracts: [],
      synchronizerId:
        "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
      packageIdSelectionPreference: [
        "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 435,
              nodeId: 1,
              contractId:
                "0062e88cc4d0a76874e0cf37e8aae9a6b416bb66b85b6b9c004876b816c47654ecca121220ec35d84c81a6270426e491635388aacd216aa6f8b6a69e1e31dd7076bd1cd589",
              templateId:
                "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:a7ad2ba5c68438bb061dde91dd086b1a81ac9d65c527a86c76959ac39dd6b414",
                admin:
                  "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                guardianGovernance:
                  "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                nttCustody:
                  "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                reserveCustodian:
                  "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                chainId: "75",
                managerId: "0",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f",
                },
                transceiverEmitterId: "0",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                  id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
                },
                tokenConfig: "BurnMint",
                tokenDecimals: "8",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "eb38693acc988a6f69b8b7710ef876cce4349defe56da0354e53cde23350309a",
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
                    "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
                },
                paused: false,
                configEpoch: "1",
              },
              createdEventBlob:
                "CgMyLjES6g0KRQBi6IzE0KdodODPN+iq6aa0FrtmuFtrnABIdrgWxHZU7MoSEiDsNdhMgaYnBCbkkWNTiKrNIWqm+Lamnh4x3XB2vRzViRIDbnR0GmYKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6YTdhZDJiYTVjNjg0MzhiYjA2MWRkZTkxZGQwODZiMWE4MWFjOWQ2NWM1MjdhODZjNzY5NTlhYzM5ZGQ2YjQxNApiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZDJiNDI3MGE4ZjllZGFjMjE1MjUyODRlNTlmMDU3NjExNjNjNmQ1NDdkZmVkYzEyNGFjNjdhMGJmNTBmZjEzZgoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKUQpPQk13b3JtaG9sZS1udHQ6NjAyM2I4ODdlY2I4MTc2MWQzMjQ0MjE1YTJkNWQwMWE1MTc4N2I4ODNkNTAwZGQxODgwMjQwMzZkYjBjMTk4YQoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAZWIzODY5M2FjYzk4OGE2ZjY5YjhiNzcxMGVmODc2Y2NlNDM0OWRlZmU1NmRhMDM1NGU1M2NkZTIzMzUwMzA5YQrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAVYTm2Egy1x0UnJIE4IBPyPzc3YoEkOndXbYjl6CmNpTKEhIgOtO01ZTi77AMqStXqrqQcHdLgEN/VYGUnLi2BUKnnyoKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0OehiyQAVYgYAQioKJgokCAESIMVZUm6AlK7JZN7Rl71UlOY5RRP4SbyOzZW4OLrUOPxgEB4=",
              interfaceViews: [],
              witnessParties: [
                "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ],
              signatories: [
                "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ],
              observers: [],
              createdAt: "2026-12-08T01:10:07.297256Z",
              packageName: "ntt",
              representativePackageId:
                "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIhAUSBFt6RkE=",
      },
    ],
  },
  unpause: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00432df71f3f05fcd32abc0e5e0500819b7db96a474315fed8b62cddfe51e064a8ca121220b7a8b98faa9d3969b13beb02aec6374360e5c041a0c324d70f3d37942c4e19f5",
            choice: "SetPaused",
            choiceArgument: {
              newPaused: false,
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-4d45dfd2bf88e6a8e4ef4a490d933c82b7fb356b67d4a427d72b1ebc09b91220",
      actAs: [
        "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
      ],
      disclosedContracts: [],
      synchronizerId:
        "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
      packageIdSelectionPreference: [
        "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 506,
              nodeId: 1,
              contractId:
                "00432df71f3f05fcd32abc0e5e0500819b7db96a474315fed8b62cddfe51e064a8ca121220b7a8b98faa9d3969b13beb02aec6374360e5c041a0c324d70f3d37942c4e19f5",
              templateId:
                "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:a7ad2ba5c68438bb061dde91dd086b1a81ac9d65c527a86c76959ac39dd6b414",
                admin:
                  "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                guardianGovernance:
                  "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                nttCustody:
                  "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                reserveCustodian:
                  "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                chainId: "75",
                managerId: "0",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f",
                },
                transceiverEmitterId: "0",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                  id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
                },
                tokenConfig: "BurnMint",
                tokenDecimals: "8",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "eb38693acc988a6f69b8b7710ef876cce4349defe56da0354e53cde23350309a",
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
                    "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
                },
                paused: true,
                configEpoch: "2",
              },
              createdEventBlob:
                "CgMyLjES6g0KRQBDLfcfPwX80yq8Dl4FAIGbfblqR0MV/ti2LN3+UeBkqMoSEiC3qLmPqp05abE76wKuxjdDYOXAQaDDJNcPPTeULE4Z9RIDbnR0GmYKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6YTdhZDJiYTVjNjg0MzhiYjA2MWRkZTkxZGQwODZiMWE4MWFjOWQ2NWM1MjdhODZjNzY5NTlhYzM5ZGQ2YjQxNApiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZDJiNDI3MGE4ZjllZGFjMjE1MjUyODRlNTlmMDU3NjExNjNjNmQ1NDdkZmVkYzEyNGFjNjdhMGJmNTBmZjEzZgoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKUQpPQk13b3JtaG9sZS1udHQ6NjAyM2I4ODdlY2I4MTc2MWQzMjQ0MjE1YTJkNWQwMWE1MTc4N2I4ODNkNTAwZGQxODgwMjQwMzZkYjBjMTk4YQoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAZWIzODY5M2FjYzk4OGE2ZjY5YjhiNzcxMGVmODc2Y2NlNDM0OWRlZmU1NmRhMDM1NGU1M2NkZTIzMzUwMzA5YQrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAVYTm2Egy1x0UnJIE4IBPyPzc3YoEkOndXbYjl6CmNpTKEhIgOtO01ZTi77AMqStXqrqQcHdLgEN/VYGUnLi2BUKnnyoKBAoCEAEKBAoCGAQqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0OZgsXQQVYgYAQioKJgokCAESIDOUa2V/xKRJX+JPu2rZPwGxfi93PVQh9Y1GI9ln/ufYEB4=",
              interfaceViews: [],
              witnessParties: [
                "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ],
              signatories: [
                "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ],
              observers: [],
              createdAt: "2026-12-08T01:11:07.314328Z",
              packageName: "ntt",
              representativePackageId:
                "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIwwYSBOqVlOc=",
      },
    ],
    managers: {
      managers: [
        {
          managerAddress:
            "d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f",
          contractId:
            "0062e88cc4d0a76874e0cf37e8aae9a6b416bb66b85b6b9c004876b816c47654ecca121220ec35d84c81a6270426e491635388aacd216aa6f8b6a69e1e31dd7076bd1cd589",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
          },
          reserveCustodian:
            "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
              "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "0061f4a9a5ab1bb3cc4558eb1e41532f0b93d9ecb19a827daae9c9123fed39651bca1212204eb4938e1b9943ac5e6308559d96630820fbcfc59c5d23b37fac7a8b930409a3",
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
                "0042f50d079d179c65d20a3ba5c173a8df273123c787caca5cbf97c884e052e470ca12122062e48f792d3f60070d8e3b65ee7363a1d564c5ea35d128a4eaf809c3c5658755",
              coreStateCid:
                "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
              consistencyLevel: "0",
              payer:
                "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              feeAllocation: null,
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-ea2d568f7405d08ad972958deeaacd7a3201e62d1b961ccd35bd3a53bc6bbafc",
      actAs: [
        "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
      ],
      disclosedContracts: [
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
          contractId:
            "0042f50d079d179c65d20a3ba5c173a8df273123c787caca5cbf97c884e052e470ca12122062e48f792d3f60070d8e3b65ee7363a1d564c5ea35d128a4eaf809c3c5658755",
          createdEventBlob:
            "CgMyLjESngUKRQBC9Q0HnRecZdIKO6XBc6jfJzEjx4fKyly/l8iE4FLkcMoSEiBi5I95LT9gBw2OO2Xuc2Oh1WTF6jXRKKTq+AnDxWWHVRINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAN2MwODczYmJlMzY1ZWUzZjI0ZGU1M2QwZTE1ZjNjMmMyMzAzMzhmNzA1OGI3M2EwZDEwODliZWFjYmZlZWM5ZAoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NDmPAMgBFWIGAEIqCiYKJAgBEiC4oJ/cqWA3isIq1/ehJhFQd9GkTTvO8jW3/NrJsXU7+BAe",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
          createdEventBlob:
            "CgMyLjESowkKRQDMGyjaA4A4QRcTFq/0gvrPiqOMJAfC0gDxaiRV2s2BGsoSEiDlJy5zU9WPbjFs1lp4v0PrziInHR+yssAZ740xM8ZzvBINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ54vJ3ABViBgBCKgomCiQIARIgcx4hFGLL4jEO8RL0KJyDBffY3JE2Gt9rih92UtccvRkQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
      ],
      synchronizerId:
        "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
      packageIdSelectionPreference: [
        "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 509,
              nodeId: 1,
              contractId:
                "0061f4a9a5ab1bb3cc4558eb1e41532f0b93d9ecb19a827daae9c9123fed39651bca1212204eb4938e1b9943ac5e6308559d96630820fbcfc59c5d23b37fac7a8b930409a3",
              templateId:
                "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:a7ad2ba5c68438bb061dde91dd086b1a81ac9d65c527a86c76959ac39dd6b414",
                admin:
                  "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                guardianGovernance:
                  "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                nttCustody:
                  "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                reserveCustodian:
                  "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                chainId: "75",
                managerId: "0",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f",
                },
                transceiverEmitterId: "0",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                  id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
                },
                tokenConfig: "BurnMint",
                tokenDecimals: "8",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "eb38693acc988a6f69b8b7710ef876cce4349defe56da0354e53cde23350309a",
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
                    "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
                },
                paused: false,
                configEpoch: "3",
              },
              createdEventBlob:
                "CgMyLjES6g0KRQBh9KmlqxuzzEVY6x5BUy8Lk9nssZqCfarpyRI/7TllG8oSEiBOtJOOG5lDrF5jCFWdlmMIIPvPxZxdI7N/rHqLkwQJoxIDbnR0GmYKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6YTdhZDJiYTVjNjg0MzhiYjA2MWRkZTkxZGQwODZiMWE4MWFjOWQ2NWM1MjdhODZjNzY5NTlhYzM5ZGQ2YjQxNApiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZDJiNDI3MGE4ZjllZGFjMjE1MjUyODRlNTlmMDU3NjExNjNjNmQ1NDdkZmVkYzEyNGFjNjdhMGJmNTBmZjEzZgoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKUQpPQk13b3JtaG9sZS1udHQ6NjAyM2I4ODdlY2I4MTc2MWQzMjQ0MjE1YTJkNWQwMWE1MTc4N2I4ODNkNTAwZGQxODgwMjQwMzZkYjBjMTk4YQoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAZWIzODY5M2FjYzk4OGE2ZjY5YjhiNzcxMGVmODc2Y2NlNDM0OWRlZmU1NmRhMDM1NGU1M2NkZTIzMzUwMzA5YQrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAVYTm2Egy1x0UnJIE4IBPyPzc3YoEkOndXbYjl6CmNpTKEhIgOtO01ZTi77AMqStXqrqQcHdLgEN/VYGUnLi2BUKnnyoKBAoCEAAKBAoCGAYqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0OWnctwQVYgYAQioKJgokCAESIBTM2XFZAd6U7ra/gqHDh4Z3nxxE+UtwqhJVQP7VQjheEB4=",
              interfaceViews: [],
              witnessParties: [
                "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ],
              signatories: [
                "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ],
              observers: [],
              createdAt: "2026-12-08T01:11:13.257577Z",
              packageName: "ntt",
              representativePackageId:
                "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIxQYSBEGTTys=",
      },
    ],
    flowUrl:
      "/v1/flows/transfer?manager=d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f&omit-preapproval=true",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "0061f4a9a5ab1bb3cc4558eb1e41532f0b93d9ecb19a827daae9c9123fed39651bca1212204eb4938e1b9943ac5e6308559d96630820fbcfc59c5d23b37fac7a8b930409a3",
          createdEventBlob:
            "CgMyLjES6g0KRQBh9KmlqxuzzEVY6x5BUy8Lk9nssZqCfarpyRI/7TllG8oSEiBOtJOOG5lDrF5jCFWdlmMIIPvPxZxdI7N/rHqLkwQJoxIDbnR0GmYKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6YTdhZDJiYTVjNjg0MzhiYjA2MWRkZTkxZGQwODZiMWE4MWFjOWQ2NWM1MjdhODZjNzY5NTlhYzM5ZGQ2YjQxNApiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZDJiNDI3MGE4ZjllZGFjMjE1MjUyODRlNTlmMDU3NjExNjNjNmQ1NDdkZmVkYzEyNGFjNjdhMGJmNTBmZjEzZgoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKUQpPQk13b3JtaG9sZS1udHQ6NjAyM2I4ODdlY2I4MTc2MWQzMjQ0MjE1YTJkNWQwMWE1MTc4N2I4ODNkNTAwZGQxODgwMjQwMzZkYjBjMTk4YQoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAZWIzODY5M2FjYzk4OGE2ZjY5YjhiNzcxMGVmODc2Y2NlNDM0OWRlZmU1NmRhMDM1NGU1M2NkZTIzMzUwMzA5YQrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAVYTm2Egy1x0UnJIE4IBPyPzc3YoEkOndXbYjl6CmNpTKEhIgOtO01ZTi77AMqStXqrqQcHdLgEN/VYGUnLi2BUKnnyoKBAoCEAAKBAoCGAYqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0OWnctwQVYgYAQioKJgokCAESIBTM2XFZAd6U7ra/gqHDh4Z3nxxE+UtwqhJVQP7VQjheEB4=",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            namespace:
              "ntt:a7ad2ba5c68438bb061dde91dd086b1a81ac9d65c527a86c76959ac39dd6b414",
            admin:
              "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            nttCustody:
              "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            reserveCustodian:
              "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            chainId: "75",
            managerId: "0",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f",
            },
            transceiverEmitterId: "0",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
            },
            tokenConfig: "BurnMint",
            tokenDecimals: "8",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "eb38693acc988a6f69b8b7710ef876cce4349defe56da0354e53cde23350309a",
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
                "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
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
            "0042f50d079d179c65d20a3ba5c173a8df273123c787caca5cbf97c884e052e470ca12122062e48f792d3f60070d8e3b65ee7363a1d564c5ea35d128a4eaf809c3c5658755",
          createdEventBlob:
            "CgMyLjESngUKRQBC9Q0HnRecZdIKO6XBc6jfJzEjx4fKyly/l8iE4FLkcMoSEiBi5I95LT9gBw2OO2Xuc2Oh1WTF6jXRKKTq+AnDxWWHVRINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAN2MwODczYmJlMzY1ZWUzZjI0ZGU1M2QwZTE1ZjNjMmMyMzAzMzhmNzA1OGI3M2EwZDEwODliZWFjYmZlZWM5ZAoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NDmPAMgBFWIGAEIqCiYKJAgBEiC4oJ/cqWA3isIq1/ehJhFQd9GkTTvO8jW3/NrJsXU7+BAe",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            owner:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            emitterId: "0",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "7c0873bbe365ee3f24de53d0e15f3c2c230338f7058b73a0d1089beacbfeec9d",
            },
            sequence: "3",
          },
        },
        {
          role: "CoreState",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
          createdEventBlob:
            "CgMyLjESowkKRQDMGyjaA4A4QRcTFq/0gvrPiqOMJAfC0gDxaiRV2s2BGsoSEiDlJy5zU9WPbjFs1lp4v0PrziInHR+yssAZ740xM8ZzvBINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ54vJ3ABViBgBCKgomCiQIARIgcx4hFGLL4jEO8RL0KJyDBffY3JE2Gt9rih92UtccvRkQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
                "SdkFeeInstrumentAdmin-s6-4f1df03a::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s6-9b3970be::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "committed canonical CoinFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
          createdEventBlob:
            "CgMyLjES0wMKRQBVhObYSDLXHRSckgTggE/I/NzdigSQ6d1dtiOXoKY2lMoSEiA607TVlOLvsAypK1equpBwd0uAQ39VgZScuLYFQqefKhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ58wKmABViBgBCKgomCiQIARIg4jk0h3wVeDUW78kKgKXtXApPO0NV7KEuqnHdeBdFCSoQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "d2b4270a8f9edac21525284e59f05761163c6d547dfedc124ac67a0bf50ff13f",
          contractId:
            "0061f4a9a5ab1bb3cc4558eb1e41532f0b93d9ecb19a827daae9c9123fed39651bca1212204eb4938e1b9943ac5e6308559d96630820fbcfc59c5d23b37fac7a8b930409a3",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            id: "wormhole-ntt:6023b887ecb81761d3244215a2d5d01a51787b883d500dd188024036db0c198a",
          },
          reserveCustodian:
            "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s6-40b5f04b::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
              "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "000d745e0d4902d1d5fd2a5eead24bbfef2dfcdee85e0ce32f05af2f5650ee5ad5ca121220cc48fb7c29d1b532a7ec5874d4ed5a34aa4dbc51fddd2629434d07b50bc4a4bc",
            choice: "ProposeAdminTransfer",
            choiceArgument: {
              newAdmin:
                "SdkOther-s6-2d0cd0f1::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            },
          },
        },
      ],
      commandId:
        "ntt-admin-propose-15170bec214983ddfb7484d2b458aeece18d72f15deee6389f5f3aadeb9a220e",
      actAs: [
        "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
      ],
      disclosedContracts: [],
      synchronizerId:
        "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
      packageIdSelectionPreference: [
        "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 462,
              nodeId: 1,
              contractId:
                "000d745e0d4902d1d5fd2a5eead24bbfef2dfcdee85e0ce32f05af2f5650ee5ad5ca121220cc48fb7c29d1b532a7ec5874d4ed5a34aa4dbc51fddd2629434d07b50bc4a4bc",
              templateId:
                "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:a49af053109972b790eab7f1433178c887f551d80b81a9324531f12b4c103e7c",
                admin:
                  "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                guardianGovernance:
                  "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                nttCustody:
                  "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                reserveCustodian:
                  "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                chainId: "75",
                managerId: "2",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "5cc5457e70904b9dc53ba45655f1836f4495f88276257b2a5e1749202d36fc6c",
                },
                transceiverEmitterId: "2",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                  id: "sdk-owned-s6",
                },
                tokenConfig: "LockUnlock",
                tokenDecimals: "10",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "9beadfc4b581b63ef2db63669acec9c61c19bc9de4d8eb9a3647c8ae0f6d06a9",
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
                    "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
                },
                paused: false,
                configEpoch: "1",
              },
              createdEventBlob:
                "CgMyLjESrQ0KRQANdF4NSQLR1f0qXurSS7/vLfze6F4M4y8Fry9WUO5a1coSEiDMSPt8KdG1MqfsWHTU7Vo0qk28Uf3dJilDTQe1C8SkvBIDbnR0GmYKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIilglqkwkKSApGQkRudHQ6YTQ5YWYwNTMxMDk5NzJiNzkwZWFiN2YxNDMzMTc4Yzg4N2Y1NTFkODBiODFhOTMyNDUzMWYxMmI0YzEwM2U3YwpjCmE6X1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NApjCmE6X1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmMKYTpfU2RrT3duZWRBZG1pbi1zNi1mYjlhMGY1ODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkA1Y2M1NDU3ZTcwOTA0YjlkYzUzYmE0NTY1NWYxODM2ZjQ0OTVmODgyNzYyNTdiMmE1ZTE3NDkyMDJkMzZmYzZjCgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0ChAKDkIMc2RrLW93bmVkLXM2ChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQDliZWFkZmM0YjU4MWI2M2VmMmRiNjM2NjlhY2VjOWM2MWMxOWJjOWRlNGQ4ZWI5YTM2NDdjOGFlMGY2ZDA2YTkK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFAFWE5thIMtcdFJySBOCAT8j83N2KBJDp3V22I5egpjaUyhISIDrTtNWU4u+wDKkrV6q6kHB3S4BDf1WBlJy4tgVCp58qCgQKAhAACgQKAhgCKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0Kl9TZGtOdHRDdXN0b2R5LXM2LWM4MTJhNzZkOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NCpfU2RrT3duZWRBZG1pbi1zNi1mYjlhMGY1ODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ5SOgLARViBgBCKgomCiQIARIgAuRUD9+TC4IxzuHkcy3xCb1WJtksE+p2SKpEhK52N1YQHg==",
              interfaceViews: [],
              witnessParties: [
                "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ],
              signatories: [
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
                "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ],
              observers: [],
              createdAt: "2026-12-08T01:10:11.656776Z",
              packageName: "ntt",
              representativePackageId:
                "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI0AUSBFfxw9E=",
      },
    ],
    flowUrl:
      "/v1/flows/transfer?manager=5cc5457e70904b9dc53ba45655f1836f4495f88276257b2a5e1749202d36fc6c&omit-preapproval=true",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "000d745e0d4902d1d5fd2a5eead24bbfef2dfcdee85e0ce32f05af2f5650ee5ad5ca121220cc48fb7c29d1b532a7ec5874d4ed5a34aa4dbc51fddd2629434d07b50bc4a4bc",
          createdEventBlob:
            "CgMyLjESrQ0KRQANdF4NSQLR1f0qXurSS7/vLfze6F4M4y8Fry9WUO5a1coSEiDMSPt8KdG1MqfsWHTU7Vo0qk28Uf3dJilDTQe1C8SkvBIDbnR0GmYKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIilglqkwkKSApGQkRudHQ6YTQ5YWYwNTMxMDk5NzJiNzkwZWFiN2YxNDMzMTc4Yzg4N2Y1NTFkODBiODFhOTMyNDUzMWYxMmI0YzEwM2U3YwpjCmE6X1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NApjCmE6X1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmMKYTpfU2RrT3duZWRBZG1pbi1zNi1mYjlhMGY1ODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkA1Y2M1NDU3ZTcwOTA0YjlkYzUzYmE0NTY1NWYxODM2ZjQ0OTVmODgyNzYyNTdiMmE1ZTE3NDkyMDJkMzZmYzZjCgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0ChAKDkIMc2RrLW93bmVkLXM2ChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQDliZWFkZmM0YjU4MWI2M2VmMmRiNjM2NjlhY2VjOWM2MWMxOWJjOWRlNGQ4ZWI5YTM2NDdjOGFlMGY2ZDA2YTkK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFAFWE5thIMtcdFJySBOCAT8j83N2KBJDp3V22I5egpjaUyhISIDrTtNWU4u+wDKkrV6q6kHB3S4BDf1WBlJy4tgVCp58qCgQKAhAACgQKAhgCKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0Kl9TZGtOdHRDdXN0b2R5LXM2LWM4MTJhNzZkOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NCpfU2RrT3duZWRBZG1pbi1zNi1mYjlhMGY1ODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ5SOgLARViBgBCKgomCiQIARIgAuRUD9+TC4IxzuHkcy3xCb1WJtksE+p2SKpEhK52N1YQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            namespace:
              "ntt:a49af053109972b790eab7f1433178c887f551d80b81a9324531f12b4c103e7c",
            admin:
              "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            nttCustody:
              "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            reserveCustodian:
              "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            chainId: "75",
            managerId: "2",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "5cc5457e70904b9dc53ba45655f1836f4495f88276257b2a5e1749202d36fc6c",
            },
            transceiverEmitterId: "2",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              id: "sdk-owned-s6",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "9beadfc4b581b63ef2db63669acec9c61c19bc9de4d8eb9a3647c8ae0f6d06a9",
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
                "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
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
            "0013bfbadda677f150564b942e39bc92ea183e5b5bf3c07cbb7f2a5ea049621d6aca1212201be6910671f853f275f4bc8eabbbe6ac475a17b81c936f1594252eb9da24cf53",
          createdEventBlob:
            "CgMyLjESngUKRQATv7rdpnfxUFZLlC45vJLqGD5bW/PAfLt/Kl6gSWIdasoSEiAb5pEGcfhT8nX0vI6ru+asR1oXuByTbxWUJS652iTPUxINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYBApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAYWIwMWUwZmEyZTQ0YWJkMWQ0YTk0NDRkZWVjNjM3NGE3ZGIyMGZmZmFmZjIyN2MwNTllMmZjNzIxNTg0ZjdhYQoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NDlI6AsBFWIGAEIqCiYKJAgBEiAVfZM7HyNK4wpqh9F41fp1SKS5nqEZsM+joM4BF+DkUhAe",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            owner:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            emitterId: "2",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "ab01e0fa2e44abd1d4a9444deec6374a7db20fffaff227c059e2fc721584f7aa",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
          createdEventBlob:
            "CgMyLjESowkKRQDMGyjaA4A4QRcTFq/0gvrPiqOMJAfC0gDxaiRV2s2BGsoSEiDlJy5zU9WPbjFs1lp4v0PrziInHR+yssAZ740xM8ZzvBINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ54vJ3ABViBgBCKgomCiQIARIgcx4hFGLL4jEO8RL0KJyDBffY3JE2Gt9rih92UtccvRkQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
                "SdkFeeInstrumentAdmin-s6-4f1df03a::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s6-9b3970be::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "000de673afe7c6a1d17efb39f9ad027cfd06d0aef3352784b554d978295d06d237ca12122063f4b82edd1d49d5966b02a0c7030ea1357592419a8a4a076fabd729da2e2763",
          createdEventBlob:
            "CgMyLjESgQYKRQAN5nOv58ah0X77OfmtAnz9BtCu8zUnhLVU2XgpXQbSN8oSEiBj9Lgu3R1J1ZZrAqDHAw6hNXWSQZqKSgdvq9cp2i4nYxIDbnR0GmcKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsoCascCCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NApjCmE6X1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0ClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkA1Y2M1NDU3ZTcwOTA0YjlkYzUzYmE0NTY1NWYxODM2ZjQ0OTVmODgyNzYyNTdiMmE1ZTE3NDkyMDJkMzZmYzZjChAKDjIMMC4wMDAwMDAwMDAwCgQKAloAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0Ml9TZGtPd25lZEFkbWluLXM2LWZiOWEwZjU4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NDkujgMBFWIGAEIqCiYKJAgBEiANcBmyCpTpYbfy6N5d73DtqlSugM2+nVyuAN5gVZvCkBAe",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            admin:
              "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "5cc5457e70904b9dc53ba45655f1836f4495f88276257b2a5e1749202d36fc6c",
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
            "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
          createdEventBlob:
            "CgMyLjES0wMKRQBVhObYSDLXHRSckgTggE/I/NzdigSQ6d1dtiOXoKY2lMoSEiA607TVlOLvsAypK1equpBwd0uAQ39VgZScuLYFQqefKhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ58wKmABViBgBCKgomCiQIARIg4jk0h3wVeDUW78kKgKXtXApPO0NV7KEuqnHdeBdFCSoQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "5cc5457e70904b9dc53ba45655f1836f4495f88276257b2a5e1749202d36fc6c",
          contractId:
            "000d745e0d4902d1d5fd2a5eead24bbfef2dfcdee85e0ce32f05af2f5650ee5ad5ca121220cc48fb7c29d1b532a7ec5874d4ed5a34aa4dbc51fddd2629434d07b50bc4a4bc",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            id: "sdk-owned-s6",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
              "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "003f317e7c712537458d4d928ca0bb94f4c11dc911cf3f6a6f30a9d1d588d691efca121220963292cf01cb811a606c248c8730bf7df30df96e2da38031a4a13edf04d68e9c",
            choice: "AcceptAdminTransfer",
            choiceArgument: {
              newAdmin:
                "SdkOther-s6-2d0cd0f1::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              ledgerCid:
                "000de673afe7c6a1d17efb39f9ad027cfd06d0aef3352784b554d978295d06d237ca12122063f4b82edd1d49d5966b02a0c7030ea1357592419a8a4a076fabd729da2e2763",
              vettedFactory: {
                tag: "TransferFactoryCid",
                value:
                  "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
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
        "wormhole-sdk-eee2fbb62bd295f1322b777d312f314bf3281aed3b579d31677c01726330dd2e",
      actAs: [
        "SdkOther-s6-2d0cd0f1::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
      ],
      disclosedContracts: [
        {
          templateId:
            "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "003f317e7c712537458d4d928ca0bb94f4c11dc911cf3f6a6f30a9d1d588d691efca121220963292cf01cb811a606c248c8730bf7df30df96e2da38031a4a13edf04d68e9c",
          createdEventBlob:
            "CgMyLjES7Q4KRQA/MX58cSU3RY1Nkoygu5T0wR3JEc8/am8wqdHViNaR78oSEiCWMpLPAcuBGmBsJIyHML998w35bi2jgDGkoT7fBNaOnBIDbnR0GmYKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi+glq9wkKSApGQkRudHQ6YTQ5YWYwNTMxMDk5NzJiNzkwZWFiN2YxNDMzMTc4Yzg4N2Y1NTFkODBiODFhOTMyNDUzMWYxMmI0YzEwM2U3YwpjCmE6X1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NApjCmE6X1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmMKYTpfU2RrT3duZWRBZG1pbi1zNi1mYjlhMGY1ODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkA1Y2M1NDU3ZTcwOTA0YjlkYzUzYmE0NTY1NWYxODM2ZjQ0OTVmODgyNzYyNTdiMmE1ZTE3NDkyMDJkMzZmYzZjCgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0ChAKDkIMc2RrLW93bmVkLXM2ChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQDliZWFkZmM0YjU4MWI2M2VmMmRiNjM2NjlhY2VjOWM2MWMxOWJjOWRlNGQ4ZWI5YTM2NDdjOGFlMGY2ZDA2YTkK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFAFWE5thIMtcdFJySBOCAT8j83N2KBJDp3V22I5egpjaUyhISIDrTtNWU4u+wDKkrV6q6kHB3S4BDf1WBlJy4tgVCp58qCgQKAhAACgQKAhgCCmIKYFJeClw6WlNka090aGVyLXM2LTJkMGNkMGYxOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NCpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqX1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0MlpTZGtPdGhlci1zNi0yZDBjZDBmMTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ5CjftBhViBgBCKgomCiQIARIg3NIl/ikCoTrppS+D8Fklc1BWmn7vDRXni1OGN6HU9YcQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
        {
          templateId:
            "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "000de673afe7c6a1d17efb39f9ad027cfd06d0aef3352784b554d978295d06d237ca12122063f4b82edd1d49d5966b02a0c7030ea1357592419a8a4a076fabd729da2e2763",
          createdEventBlob:
            "CgMyLjESgQYKRQAN5nOv58ah0X77OfmtAnz9BtCu8zUnhLVU2XgpXQbSN8oSEiBj9Lgu3R1J1ZZrAqDHAw6hNXWSQZqKSgdvq9cp2i4nYxIDbnR0GmcKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsoCascCCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NApjCmE6X1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0ClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkA1Y2M1NDU3ZTcwOTA0YjlkYzUzYmE0NTY1NWYxODM2ZjQ0OTVmODgyNzYyNTdiMmE1ZTE3NDkyMDJkMzZmYzZjChAKDjIMMC4wMDAwMDAwMDAwCgQKAloAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0Ml9TZGtPd25lZEFkbWluLXM2LWZiOWEwZjU4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NDkujgMBFWIGAEIqCiYKJAgBEiANcBmyCpTpYbfy6N5d73DtqlSugM2+nVyuAN5gVZvCkBAe",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
        },
      ],
      synchronizerId:
        "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
      packageIdSelectionPreference: [
        "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970",
      ],
    },
    flowUrl:
      "/v1/flows/transfer?manager=5cc5457e70904b9dc53ba45655f1836f4495f88276257b2a5e1749202d36fc6c&omit-preapproval=true",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "003f317e7c712537458d4d928ca0bb94f4c11dc911cf3f6a6f30a9d1d588d691efca121220963292cf01cb811a606c248c8730bf7df30df96e2da38031a4a13edf04d68e9c",
          createdEventBlob:
            "CgMyLjES7Q4KRQA/MX58cSU3RY1Nkoygu5T0wR3JEc8/am8wqdHViNaR78oSEiCWMpLPAcuBGmBsJIyHML998w35bi2jgDGkoT7fBNaOnBIDbnR0GmYKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi+glq9wkKSApGQkRudHQ6YTQ5YWYwNTMxMDk5NzJiNzkwZWFiN2YxNDMzMTc4Yzg4N2Y1NTFkODBiODFhOTMyNDUzMWYxMmI0YzEwM2U3YwpjCmE6X1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NApjCmE6X1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmMKYTpfU2RrT3duZWRBZG1pbi1zNi1mYjlhMGY1ODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkA1Y2M1NDU3ZTcwOTA0YjlkYzUzYmE0NTY1NWYxODM2ZjQ0OTVmODgyNzYyNTdiMmE1ZTE3NDkyMDJkMzZmYzZjCgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0ChAKDkIMc2RrLW93bmVkLXM2ChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQDliZWFkZmM0YjU4MWI2M2VmMmRiNjM2NjlhY2VjOWM2MWMxOWJjOWRlNGQ4ZWI5YTM2NDdjOGFlMGY2ZDA2YTkK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFAFWE5thIMtcdFJySBOCAT8j83N2KBJDp3V22I5egpjaUyhISIDrTtNWU4u+wDKkrV6q6kHB3S4BDf1WBlJy4tgVCp58qCgQKAhAACgQKAhgCCmIKYFJeClw6WlNka090aGVyLXM2LTJkMGNkMGYxOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NCpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqX1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0MlpTZGtPdGhlci1zNi0yZDBjZDBmMTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ5CjftBhViBgBCKgomCiQIARIg3NIl/ikCoTrppS+D8Fklc1BWmn7vDRXni1OGN6HU9YcQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            namespace:
              "ntt:a49af053109972b790eab7f1433178c887f551d80b81a9324531f12b4c103e7c",
            admin:
              "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            nttCustody:
              "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            reserveCustodian:
              "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            chainId: "75",
            managerId: "2",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "5cc5457e70904b9dc53ba45655f1836f4495f88276257b2a5e1749202d36fc6c",
            },
            transceiverEmitterId: "2",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              id: "sdk-owned-s6",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "9beadfc4b581b63ef2db63669acec9c61c19bc9de4d8eb9a3647c8ae0f6d06a9",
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
                "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
            },
            paused: false,
            configEpoch: "1",
            pendingAdmin:
              "SdkOther-s6-2d0cd0f1::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
          contractId:
            "0013bfbadda677f150564b942e39bc92ea183e5b5bf3c07cbb7f2a5ea049621d6aca1212201be6910671f853f275f4bc8eabbbe6ac475a17b81c936f1594252eb9da24cf53",
          createdEventBlob:
            "CgMyLjESngUKRQATv7rdpnfxUFZLlC45vJLqGD5bW/PAfLt/Kl6gSWIdasoSEiAb5pEGcfhT8nX0vI6ru+asR1oXuByTbxWUJS652iTPUxINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYBApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAYWIwMWUwZmEyZTQ0YWJkMWQ0YTk0NDRkZWVjNjM3NGE3ZGIyMGZmZmFmZjIyN2MwNTllMmZjNzIxNTg0ZjdhYQoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NDlI6AsBFWIGAEIqCiYKJAgBEiAVfZM7HyNK4wpqh9F41fp1SKS5nqEZsM+joM4BF+DkUhAe",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            owner:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            emitterId: "2",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "ab01e0fa2e44abd1d4a9444deec6374a7db20fffaff227c059e2fc721584f7aa",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
          createdEventBlob:
            "CgMyLjESowkKRQDMGyjaA4A4QRcTFq/0gvrPiqOMJAfC0gDxaiRV2s2BGsoSEiDlJy5zU9WPbjFs1lp4v0PrziInHR+yssAZ740xM8ZzvBINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ54vJ3ABViBgBCKgomCiQIARIgcx4hFGLL4jEO8RL0KJyDBffY3JE2Gt9rih92UtccvRkQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
                "SdkFeeInstrumentAdmin-s6-4f1df03a::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s6-9b3970be::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "000de673afe7c6a1d17efb39f9ad027cfd06d0aef3352784b554d978295d06d237ca12122063f4b82edd1d49d5966b02a0c7030ea1357592419a8a4a076fabd729da2e2763",
          createdEventBlob:
            "CgMyLjESgQYKRQAN5nOv58ah0X77OfmtAnz9BtCu8zUnhLVU2XgpXQbSN8oSEiBj9Lgu3R1J1ZZrAqDHAw6hNXWSQZqKSgdvq9cp2i4nYxIDbnR0GmcKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsoCascCCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NApjCmE6X1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0ClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkA1Y2M1NDU3ZTcwOTA0YjlkYzUzYmE0NTY1NWYxODM2ZjQ0OTVmODgyNzYyNTdiMmE1ZTE3NDkyMDJkMzZmYzZjChAKDjIMMC4wMDAwMDAwMDAwCgQKAloAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0Ml9TZGtPd25lZEFkbWluLXM2LWZiOWEwZjU4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NDkujgMBFWIGAEIqCiYKJAgBEiANcBmyCpTpYbfy6N5d73DtqlSugM2+nVyuAN5gVZvCkBAe",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            admin:
              "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "5cc5457e70904b9dc53ba45655f1836f4495f88276257b2a5e1749202d36fc6c",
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
            "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
          createdEventBlob:
            "CgMyLjES0wMKRQBVhObYSDLXHRSckgTggE/I/NzdigSQ6d1dtiOXoKY2lMoSEiA607TVlOLvsAypK1equpBwd0uAQ39VgZScuLYFQqefKhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ58wKmABViBgBCKgomCiQIARIg4jk0h3wVeDUW78kKgKXtXApPO0NV7KEuqnHdeBdFCSoQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "5cc5457e70904b9dc53ba45655f1836f4495f88276257b2a5e1749202d36fc6c",
          contractId:
            "003f317e7c712537458d4d928ca0bb94f4c11dc911cf3f6a6f30a9d1d588d691efca121220963292cf01cb811a606c248c8730bf7df30df96e2da38031a4a13edf04d68e9c",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            id: "sdk-owned-s6",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
  acceptBack: {
    flowUrl:
      "/v1/flows/transfer?manager=5cc5457e70904b9dc53ba45655f1836f4495f88276257b2a5e1749202d36fc6c&omit-preapproval=true",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "0067f22a06d085b79048cb462213dfc46ae3b7f4409814c9b9748bc97ce3f8cdcfca1212208b40f3c8c9ebedbebf1e0126219ffdfaf2acb803dd2e056600332f9a9caacffb",
          createdEventBlob:
            "CgMyLjES6A4KRQBn8ioG0IW3kEjLRiIT38Rq47f0QJgUybl0i8l84/jNz8oSEiCLQPPIyevtvr8eASYhn/368qy4A90uBWYAMy+anKrP+xIDbnR0GmYKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi9Qlq8gkKSApGQkRudHQ6YTQ5YWYwNTMxMDk5NzJiNzkwZWFiN2YxNDMzMTc4Yzg4N2Y1NTFkODBiODFhOTMyNDUzMWYxMmI0YzEwM2U3YwpeClw6WlNka090aGVyLXM2LTJkMGNkMGYxOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKYwphOl9TZGtOdHRDdXN0b2R5LXM2LWM4MTJhNzZkOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NApeClw6WlNka090aGVyLXM2LTJkMGNkMGYxOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoFCgMYlgEKBAoCGAQKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDVjYzU0NTdlNzA5MDRiOWRjNTNiYTQ1NjU1ZjE4MzZmNDQ5NWY4ODI3NjI1N2IyYTVlMTc0OTIwMmQzNmZjNmMKBAoCGAQKhAEKgQFqfwprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKEAoOQgxzZGstb3duZWQtczYKEAoOegwKCkxvY2tVbmxvY2sKBAoCGBQKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAOWJlYWRmYzRiNTgxYjYzZWYyZGI2MzY2OWFjZWM5YzYxYzE5YmM5ZGU0ZDhlYjlhMzY0N2M4YWUwZjZkMDZhOQrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KElRyYW5zZmVyRmFjdG9yeUNpZBJHSkUAVYTm2Egy1x0UnJIE4IBPyPzc3YoEkOndXbYjl6CmNpTKEhIgOtO01ZTi77AMqStXqrqQcHdLgEN/VYGUnLi2BUKnnyoKBAoCEAAKBAoCGAQKZwplUmMKYTpfU2RrT3duZWRBZG1pbi1zNi1mYjlhMGY1ODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0KlpTZGtPdGhlci1zNi0yZDBjZDBmMTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQyX1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0OakgXQcVYgYAQioKJgokCAESINAQ0fo7xrWFDPqWGDVMRIESKdS4z5AQy6Lef/sb2v+HEB4=",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            namespace:
              "ntt:a49af053109972b790eab7f1433178c887f551d80b81a9324531f12b4c103e7c",
            admin:
              "SdkOther-s6-2d0cd0f1::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            nttCustody:
              "SdkNttCustody-s6-c812a76d::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            reserveCustodian:
              "SdkOther-s6-2d0cd0f1::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            chainId: "75",
            managerId: "2",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "5cc5457e70904b9dc53ba45655f1836f4495f88276257b2a5e1749202d36fc6c",
            },
            transceiverEmitterId: "2",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              id: "sdk-owned-s6",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "9beadfc4b581b63ef2db63669acec9c61c19bc9de4d8eb9a3647c8ae0f6d06a9",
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
                "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
            },
            paused: false,
            configEpoch: "2",
            pendingAdmin:
              "SdkOwnedAdmin-s6-fb9a0f58::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
          contractId:
            "0013bfbadda677f150564b942e39bc92ea183e5b5bf3c07cbb7f2a5ea049621d6aca1212201be6910671f853f275f4bc8eabbbe6ac475a17b81c936f1594252eb9da24cf53",
          createdEventBlob:
            "CgMyLjESngUKRQATv7rdpnfxUFZLlC45vJLqGD5bW/PAfLt/Kl6gSWIdasoSEiAb5pEGcfhT8nX0vI6ru+asR1oXuByTbxWUJS652iTPUxINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYBApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAYWIwMWUwZmEyZTQ0YWJkMWQ0YTk0NDRkZWVjNjM3NGE3ZGIyMGZmZmFmZjIyN2MwNTllMmZjNzIxNTg0ZjdhYQoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NDlI6AsBFWIGAEIqCiYKJAgBEiAVfZM7HyNK4wpqh9F41fp1SKS5nqEZsM+joM4BF+DkUhAe",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            owner:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            emitterId: "2",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "ab01e0fa2e44abd1d4a9444deec6374a7db20fffaff227c059e2fc721584f7aa",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00cc1b28da03803841171316aff482facf8aa38c2407c2d200f16a2455dacd811aca121220e5272e7353d58f6e316cd65a78bf43ebce22271d1fb2b2c019ef8d3133c673bc",
          createdEventBlob:
            "CgMyLjESowkKRQDMGyjaA4A4QRcTFq/0gvrPiqOMJAfC0gDxaiRV2s2BGsoSEiDlJy5zU9WPbjFs1lp4v0PrziInHR+yssAZ740xM8ZzvBINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NAoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ54vJ3ABViBgBCKgomCiQIARIgcx4hFGLL4jEO8RL0KJyDBffY3JE2Gt9rih92UtccvRkQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
                "SdkFeeInstrumentAdmin-s6-4f1df03a::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s6-9b3970be::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "00ba3ca511ae3c2cecea989365f85b3e6d66377311b3f4faad4f928a559df8cd09ca121220cf34e081b59b1ab953a65cd48b4abfddb30f38091921dbe617aa13798e2412df",
          createdEventBlob:
            "CgMyLjES9wUKRQC6PKURrjws7OqYk2X4Wz5tZjdzEbP0+q1PkopVnfjNCcoSEiDPNOCBtZsauVOmXNSLSr/dsw84CRkh2+YXqhN5jiQS3xIDbnR0GmcKQDdjZGY1NjgyMGU5YTdhNjIzMDAyZDUzYzI4Njg0NzEwNDk1MDEyMGQyMDA4Y2E3MWYwYmEwMWU1MWNlNDI5NzASCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsUCasICCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NApeClw6WlNka090aGVyLXM2LTJkMGNkMGYxOjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJANWNjNTQ1N2U3MDkwNGI5ZGM1M2JhNDU2NTVmMTgzNmY0NDk1Zjg4Mjc2MjU3YjJhNWUxNzQ5MjAyZDM2ZmM2YwoQCg4yDDAuMDAwMDAwMDAwMAoECgJaACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwMzY5YjZkNGEyZThmNzIxZWIwZmMzYzhkMGUyYTc0ZTA0MmM0MjI4YzZmM2I4OTRkYmY2YTBjMTcyOTk4NDk1NDJaU2RrT3RoZXItczYtMmQwY2QwZjE6OjEyMjAzNjliNmQ0YTJlOGY3MjFlYjBmYzNjOGQwZTJhNzRlMDQyYzQyMjhjNmYzYjg5NGRiZjZhMGMxNzI5OTg0OTU0OXttSQcVYgYAQioKJgokCAESIMJDxpyPyTyXZ8usGPRn2SN8CuejTKyuiu6D0TZvKnzsEB4=",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            admin:
              "SdkOther-s6-2d0cd0f1::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "5cc5457e70904b9dc53ba45655f1836f4495f88276257b2a5e1749202d36fc6c",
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
            "005584e6d84832d71d149c9204e0804fc8fcdcdd8a0490e9dd5db62397a0a63694ca1212203ad3b4d594e2efb00ca92b57aaba9070774b80437f5581949cb8b60542a79f2a",
          createdEventBlob:
            "CgMyLjES0wMKRQBVhObYSDLXHRSckgTggE/I/NzdigSQ6d1dtiOXoKY2lMoSEiA607TVlOLvsAypK1equpBwd0uAQ39VgZScuLYFQqefKhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDM2OWI2ZDRhMmU4ZjcyMWViMGZjM2M4ZDBlMmE3NGUwNDJjNDIyOGM2ZjNiODk0ZGJmNmEwYzE3Mjk5ODQ5NTQ58wKmABViBgBCKgomCiQIARIg4jk0h3wVeDUW78kKgKXtXApPO0NV7KEuqnHdeBdFCSoQHg==",
          synchronizerId:
            "synchronizer-1::12208d43de3b74ee64a8c2f98d2ab6f0e718cf42177daa89397afc918c3015f6bd3a",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "5cc5457e70904b9dc53ba45655f1836f4495f88276257b2a5e1749202d36fc6c",
          contractId:
            "0067f22a06d085b79048cb462213dfc46ae3b7f4409814c9b9748bc97ce3f8cdcfca1212208b40f3c8c9ebedbebf1e0126219ffdfaf2acb803dd2e056600332f9a9caacffb",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
            id: "sdk-owned-s6",
          },
          reserveCustodian:
            "SdkOther-s6-2d0cd0f1::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOther-s6-2d0cd0f1::1220369b6d4a2e8f721eb0fc3c8d0e2a74e042c4228c6f3b894dbf6a0c1729984954",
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
