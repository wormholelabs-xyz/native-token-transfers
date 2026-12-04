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
        "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
      instrumentAdmin:
        "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
      managerAddress:
        "f94f29dfb96906a149d3594576f1b1db5b05e82d6c511d3bf441278a0ce832c5",
      tokenDecimals: 10,
      instrumentId: "sdk-owned-s2",
      reserveCustodian:
        "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
      transceiverAddress:
        "5ba831ba7293f8d8e17915c019f6ea5872a66d5c959db28752a9186c9a80cd24",
    },
    guardianGovernance:
      "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
    burning: {
      admin:
        "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
      instrumentAdmin:
        "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
      managerAddress:
        "25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd",
      tokenDecimals: 8,
      instrumentId:
        "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
      reserveCustodian:
        "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
      transceiverAddress:
        "195ff2ae848cab3e1d748c98dabab80029f1734d20b7330c05fe16a9bda60ec4",
    },
    locking: {
      admin:
        "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
      instrumentAdmin:
        "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
      managerAddress:
        "48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592",
      tokenDecimals: 10,
      instrumentId: "sdk-lock-s2",
      reserveCustodian:
        "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
      transceiverAddress:
        "37067c0085e8f6c3965f77a9aa2bb49986a8c0681bc61559731a488dfe7259f5",
    },
    nttCustody:
      "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
    user: "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
    other:
      "SdkOther-s2-2d0cd0f1::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
  },
  managers: {
    managers: [
      {
        managerAddress:
          "25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd",
        contractId:
          "00ad1df3246545bb6156e4e5f189a8f72fd26f75960881634263c2dceb82d05467ca1212207da3360a677a6f75bbb572769eb8a9927e22fc8ec4954ec3415c1d9420ec74bf",
        chainId: 75,
        managerId: "0",
        tokenConfig: "BurnMint",
        instrumentId: {
          admin:
            "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
        },
        reserveCustodian:
          "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
        paused: false,
        tokenDecimals: 8,
        admin:
          "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
          "48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592",
        contractId:
          "00d25f0dd0078cf10886be407861b696f497831de077f704ffe2588ae0cc0dd52cca1212204ef445e49b4c3e62b66cbda7043320ddcdca4d8e60d79c59e641422fbfe4d13b",
        chainId: 75,
        managerId: "1",
        tokenConfig: "LockUnlock",
        instrumentId: {
          admin:
            "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          id: "sdk-lock-s2",
        },
        reserveCustodian:
          "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
        paused: false,
        tokenDecimals: 10,
        admin:
          "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
          "f94f29dfb96906a149d3594576f1b1db5b05e82d6c511d3bf441278a0ce832c5",
        contractId:
          "00e3b6342857201458a664a2c402ce904e1bd00935afc98cd60d82d9e61cd74e61ca1212208a329c126db67ba36605ae8affeae9c97f1c7590a61c9c3ed0a15d75c7837f6f",
        chainId: 75,
        managerId: "2",
        tokenConfig: "LockUnlock",
        instrumentId: {
          admin:
            "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          id: "sdk-owned-s2",
        },
        reserveCustodian:
          "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
        paused: false,
        tokenDecimals: 10,
        admin:
          "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
              "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00ad1df3246545bb6156e4e5f189a8f72fd26f75960881634263c2dceb82d05467ca1212207da3360a677a6f75bbb572769eb8a9927e22fc8ec4954ec3415c1d9420ec74bf",
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              transceiverEmitterCid:
                "006aa1e6727a40c23f1473cf0bc996fca12727a38f0c6f111cca95dd612ed9e262ca121220457abeb575e289c30926522e9e8559f134a72490ab08dc7532f2e0b501e4f045",
              coreStateCid:
                "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
              ledgerCid: null,
              recipientChain: "2",
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000aa",
              },
              rawAmount: "100000000",
              nonce: "3081468693",
              consistencyLevel: "0",
              inputHoldingCids: [
                "008f43d2ec8fc34aa20b762aaff2e5903812037aaec67161196b94998a85a18debca1212204811d8702803f948aa6bef0f1f03e8296e2511aa2bfe7fbee5efb0c9743f98a5",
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
                  "25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd",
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
        "ntt-private-send-73eb98e67b7b402bf2c4e189583f12f4333912d3c56b41c1b93e71e47a949555",
      actAs: [
        "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
      ],
      disclosedContracts: [
        {
          templateId:
            "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00ad1df3246545bb6156e4e5f189a8f72fd26f75960881634263c2dceb82d05467ca1212207da3360a677a6f75bbb572769eb8a9927e22fc8ec4954ec3415c1d9420ec74bf",
          createdEventBlob:
            "CgMyLjES6g0KRQCtHfMkZUW7YVbk5fGJqPcv0m91lgiBY0JjwtzrgtBUZ8oSEiB9ozYKZ3pvdbu1cnaeuKmSfiL8jsSVTsNBXB2UIOx0vxIDbnR0GmYKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6ZmY5NjU3ZTQzNzlkYWIzYzg2MWFmN2Y4MWM2YTJmMzBhZjUyZTAyOTMwYzk0NDgyODUxMTk0YTk3MTkwOGYzNApiCmA6XlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKYgpgOl5TZGtCdXJuQWRtaW4tczItNDBiNWYwNGI6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMjVmYzkxZjAwOTAwYzlkNTIxYWYwNjEwZDJmYjJkYmNkZDY2ZjU0ZmVjNzA0ZGQwZDFkMzBhYzM2M2ZlNmFmZAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKUQpPQk13b3JtaG9sZS1udHQ6YWNjNDQ0NjhmZmFjNDMxN2VlMzZlOWFlYjQxMjU2ODdlZjkxN2RiOTYxY2YwNjQyYmQ3ZWM1YmZkNTEyNzI1MAoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAMzI4NDNkOTMwZTVlODE3OTJkOGIxZTEyMzE2Zjc1YmU4YjdiMTFlYTE4NDk1ODIxZThmOTA3MWI1NTBiYTlhMwrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUA0aKhpTtN3n2FedMEEVe8jhckmcYhu+o2YXg55uj7wDXKEhIglfQX3Fql2crDf/bR40ymB10v6y70OzgN0o7/0gbWczIKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmOUgfCnrQYQYAQioKJgokCAESICJT/iqEPs5UptRogWlFsLxhqNCqbRIy189iue4D4UOUEB4=",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
        {
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:Emitter",
          contractId:
            "006aa1e6727a40c23f1473cf0bc996fca12727a38f0c6f111cca95dd612ed9e262ca121220457abeb575e289c30926522e9e8559f134a72490ab08dc7532f2e0b501e4f045",
          createdEventBlob:
            "CgMyLjESngUKRQBqoeZyekDCPxRzzwvJlvyhJyejjwxvERzKld1hLtniYsoSEiBFer61deKJwwkmUi6ehVnxNKckkKsI3HUy8uC1AeTwRRINd29ybWhvbGUtY29yZRpiCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMTk1ZmYyYWU4NDhjYWIzZTFkNzQ4Yzk4ZGFiYWI4MDAyOWYxNzM0ZDIwYjczMzBjMDVmZTE2YTliZGE2MGVjNAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZjlIHwp60GEGAEIqCiYKJAgBEiBeuxSDTpzREn2MX4s/sYwQ8KOKM6X+0SMZR17guvXZWxAe",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
        {
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:CoreState",
          contractId:
            "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
          createdEventBlob:
            "CgMyLjESowkKRQCetxNTmzXcSmoFAuxUPNzhy4thfY6BdB7EEZ8XiU+xaMoSEiAo/J3gnlWfWzQ6UPPbaGPm3e6bmeRuOgG+oDVylt1cQBINd29ybWhvbGUtY29yZRpkCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5+RDBedBhBgBCKgomCiQIARIgOdCHWmG+hXzQSgYt1z71gMLCU6N0Y96nQ78sa7EwPZwQHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
          createdEventBlob:
            "CgMyLjES0wMKRQDRoqGlO03efYV50wQRV7yOFySZxiG76jZheDnm6PvANcoSEiCV9BfcWqXZysN/9tHjTKYHXS/rLvQ7OA3Sjv/SBtZzMhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5dtjredBhBgBCKgomCiQIARIgv48LsvlBfvOHYIRHb+lml1L118TwOhC/KLZLKhXJG04QHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
      ],
      synchronizerId:
        "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
      packageIdSelectionPreference: [
        "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430",
      ],
    },
    flowUrl:
      "/v1/flows/transfer?manager=25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00ad1df3246545bb6156e4e5f189a8f72fd26f75960881634263c2dceb82d05467ca1212207da3360a677a6f75bbb572769eb8a9927e22fc8ec4954ec3415c1d9420ec74bf",
          createdEventBlob:
            "CgMyLjES6g0KRQCtHfMkZUW7YVbk5fGJqPcv0m91lgiBY0JjwtzrgtBUZ8oSEiB9ozYKZ3pvdbu1cnaeuKmSfiL8jsSVTsNBXB2UIOx0vxIDbnR0GmYKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6ZmY5NjU3ZTQzNzlkYWIzYzg2MWFmN2Y4MWM2YTJmMzBhZjUyZTAyOTMwYzk0NDgyODUxMTk0YTk3MTkwOGYzNApiCmA6XlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKYgpgOl5TZGtCdXJuQWRtaW4tczItNDBiNWYwNGI6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMjVmYzkxZjAwOTAwYzlkNTIxYWYwNjEwZDJmYjJkYmNkZDY2ZjU0ZmVjNzA0ZGQwZDFkMzBhYzM2M2ZlNmFmZAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKUQpPQk13b3JtaG9sZS1udHQ6YWNjNDQ0NjhmZmFjNDMxN2VlMzZlOWFlYjQxMjU2ODdlZjkxN2RiOTYxY2YwNjQyYmQ3ZWM1YmZkNTEyNzI1MAoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAMzI4NDNkOTMwZTVlODE3OTJkOGIxZTEyMzE2Zjc1YmU4YjdiMTFlYTE4NDk1ODIxZThmOTA3MWI1NTBiYTlhMwrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUA0aKhpTtN3n2FedMEEVe8jhckmcYhu+o2YXg55uj7wDXKEhIglfQX3Fql2crDf/bR40ymB10v6y70OzgN0o7/0gbWczIKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmOUgfCnrQYQYAQioKJgokCAESICJT/iqEPs5UptRogWlFsLxhqNCqbRIy189iue4D4UOUEB4=",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            namespace:
              "ntt:ff9657e4379dab3c861af7f81c6a2f30af52e02930c94482851194a971908f34",
            admin:
              "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            nttCustody:
              "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            reserveCustodian:
              "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            chainId: "75",
            managerId: "0",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd",
            },
            transceiverEmitterId: "0",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
            },
            tokenConfig: "BurnMint",
            tokenDecimals: "8",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "32843d930e5e81792d8b1e12316f75be8b7b11ea18495821e8f9071b550ba9a3",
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
                "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
            },
            paused: false,
            configEpoch: "1",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:Emitter",
          contractId:
            "006aa1e6727a40c23f1473cf0bc996fca12727a38f0c6f111cca95dd612ed9e262ca121220457abeb575e289c30926522e9e8559f134a72490ab08dc7532f2e0b501e4f045",
          createdEventBlob:
            "CgMyLjESngUKRQBqoeZyekDCPxRzzwvJlvyhJyejjwxvERzKld1hLtniYsoSEiBFer61deKJwwkmUi6ehVnxNKckkKsI3HUy8uC1AeTwRRINd29ybWhvbGUtY29yZRpiCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMTk1ZmYyYWU4NDhjYWIzZTFkNzQ4Yzk4ZGFiYWI4MDAyOWYxNzM0ZDIwYjczMzBjMDVmZTE2YTliZGE2MGVjNAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZjlIHwp60GEGAEIqCiYKJAgBEiBeuxSDTpzREn2MX4s/sYwQ8KOKM6X+0SMZR17guvXZWxAe",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            owner:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            emitterId: "0",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "195ff2ae848cab3e1d748c98dabab80029f1734d20b7330c05fe16a9bda60ec4",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:CoreState",
          contractId:
            "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
          createdEventBlob:
            "CgMyLjESowkKRQCetxNTmzXcSmoFAuxUPNzhy4thfY6BdB7EEZ8XiU+xaMoSEiAo/J3gnlWfWzQ6UPPbaGPm3e6bmeRuOgG+oDVylt1cQBINd29ybWhvbGUtY29yZRpkCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5+RDBedBhBgBCKgomCiQIARIgOdCHWmG+hXzQSgYt1z71gMLCU6N0Y96nQ78sa7EwPZwQHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
                "SdkFeeInstrumentAdmin-s2-4f1df03a::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s2-9b3970be::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "committed canonical CoinFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
          createdEventBlob:
            "CgMyLjES0wMKRQDRoqGlO03efYV50wQRV7yOFySZxiG76jZheDnm6PvANcoSEiCV9BfcWqXZysN/9tHjTKYHXS/rLvQ7OA3Sjv/SBtZzMhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5dtjredBhBgBCKgomCiQIARIgv48LsvlBfvOHYIRHb+lml1L118TwOhC/KLZLKhXJG04QHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd",
          contractId:
            "00ad1df3246545bb6156e4e5f189a8f72fd26f75960881634263c2dceb82d05467ca1212207da3360a677a6f75bbb572769eb8a9927e22fc8ec4954ec3415c1d9420ec74bf",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
          },
          reserveCustodian:
            "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
            "48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592",
          contractId:
            "00d25f0dd0078cf10886be407861b696f497831de077f704ffe2588ae0cc0dd52cca1212204ef445e49b4c3e62b66cbda7043320ddcdca4d8e60d79c59e641422fbfe4d13b",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "sdk-lock-s2",
          },
          reserveCustodian:
            "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
            "f94f29dfb96906a149d3594576f1b1db5b05e82d6c511d3bf441278a0ce832c5",
          contractId:
            "00e3b6342857201458a664a2c402ce904e1bd00935afc98cd60d82d9e61cd74e61ca1212208a329c126db67ba36605ae8affeae9c97f1c7590a61c9c3ed0a15d75c7837f6f",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "sdk-owned-s2",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
              offset: 200,
              nodeId: 1,
              contractId:
                "002121f65c2c068c564832e3ded0edc847a305a39b19e4f254068111d85fd1d8cdca121220aa59659aa56f5913a1c30fca5a3c70c215be923b6a2cf1864397b7e2a3ff2557",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                  id: "sdk-lock-s2",
                },
                owner:
                  "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
                      "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                      id: "sdk-lock-s2",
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
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              signatories: [
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              observers: [],
              createdAt: "2026-12-04T15:24:53.813443Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIywESBGDhEwQ=",
      },
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 203,
              nodeId: 9,
              contractId:
                "008f43d2ec8fc34aa20b762aaff2e5903812037aaec67161196b94998a85a18debca1212204811d8702803f948aa6bef0f1f03e8296e2511aa2bfe7fbee5efb0c9743f98a5",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                  id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
                },
                owner:
                  "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
                      "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                      id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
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
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              signatories: [
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              observers: [],
              createdAt: "2026-12-04T15:25:21.178749Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI0wESBGDhEwQ=",
      },
    ],
    transaction: {
      updateId:
        "1220ddb86c23a85c0f7246d30e246458184b9b805d031d6c0003651e652cc98d7d97",
      commandId:
        "ntt-private-send-73eb98e67b7b402bf2c4e189583f12f4333912d3c56b41c1b93e71e47a949555",
      workflowId: "",
      effectiveAt: "2026-12-04T15:25:27.180020Z",
      events: [
        {
          ExercisedEvent: {
            offset: 208,
            nodeId: 0,
            contractId:
              "00ad1df3246545bb6156e4e5f189a8f72fd26f75960881634263c2dceb82d05467ca1212207da3360a677a6f75bbb572769eb8a9927e22fc8ec4954ec3415c1d9420ec74bf",
            templateId:
              "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              transceiverEmitterCid:
                "006aa1e6727a40c23f1473cf0bc996fca12727a38f0c6f111cca95dd612ed9e262ca121220457abeb575e289c30926522e9e8559f134a72490ab08dc7532f2e0b501e4f045",
              coreStateCid:
                "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
              ledgerCid: null,
              recipientChain: "2",
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000aa",
              },
              rawAmount: "100000000",
              nonce: "3081468693",
              consistencyLevel: "0",
              inputHoldingCids: [
                "008f43d2ec8fc34aa20b762aaff2e5903812037aaec67161196b94998a85a18debca1212204811d8702803f948aa6bef0f1f03e8296e2511aa2bfe7fbee5efb0c9743f98a5",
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
                  "25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd",
              },
              expectedRecipientManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              },
            },
            actingParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            lastDescendantNodeId: 10,
            exerciseResult: {
              registrar:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              owner:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              emitterId: "0",
              sequence: "2",
              nonce: "3081468693",
              consistencyLevel: "0",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff1025fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f009100000000000000000000000000000000000000000000000000000000000000022c4d4c6a363dd4722e180fe779cc4a17cc49beb0575d3c15b152d477574e7371004f994e5454080000000005f5e10032843d930e5e81792d8b1e12316f75be8b7b11ea18495821e8f9071b550ba9a300000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
            },
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 208,
            nodeId: 3,
            contractId:
              "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "9cc2cbc838ef38dc2c7f34014c9c452bcf71b8e2a4f939235fc0b5d0924b185e:Splice.Api.Token.BurnMintV1:BurnMintFactory",
            choice: "BurnMintFactory_BurnMint",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
              },
              inputHoldingCids: [
                "008f43d2ec8fc34aa20b762aaff2e5903812037aaec67161196b94998a85a18debca1212204811d8702803f948aa6bef0f1f03e8296e2511aa2bfe7fbee5efb0c9743f98a5",
              ],
              outputs: [
                {
                  owner:
                    "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                  amount: "1.5000000000",
                  context: {
                    values: {},
                  },
                },
              ],
              extraActors: [
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            lastDescendantNodeId: 6,
            exerciseResult: {
              outputCids: [
                "00072f46b471a9b72db546027a33efe3d17352f21b407b225e416f94612646e38fca1212205b40a5ce06a055c77584c2ad6adc0aa0c7db819cb50e60b3995875162b00b9dc",
              ],
            },
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 208,
            nodeId: 5,
            contractId:
              "008f43d2ec8fc34aa20b762aaff2e5903812037aaec67161196b94998a85a18debca1212204811d8702803f948aa6bef0f1f03e8296e2511aa2bfe7fbee5efb0c9743f98a5",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            interfaceId:
              "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
            choice: "Archive",
            choiceArgument: {},
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
            offset: 208,
            nodeId: 6,
            contractId:
              "00072f46b471a9b72db546027a33efe3d17352f21b407b225e416f94612646e38fca1212205b40a5ce06a055c77584c2ad6adc0aa0c7db819cb50e60b3995875162b00b9dc",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
              },
              owner:
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              amount: "1.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            observers: [],
            createdAt: "2026-12-04T15:25:27.180020Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
        {
          ExercisedEvent: {
            offset: 208,
            nodeId: 7,
            contractId:
              "006aa1e6727a40c23f1473cf0bc996fca12727a38f0c6f111cca95dd612ed9e262ca121220457abeb575e289c30926522e9e8559f134a72490ab08dc7532f2e0b501e4f045",
            templateId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:Emitter",
            interfaceId: null,
            choice: "PublishMessage",
            choiceArgument: {
              nonce: "3081468693",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff1025fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f009100000000000000000000000000000000000000000000000000000000000000022c4d4c6a363dd4722e180fe779cc4a17cc49beb0575d3c15b152d477574e7371004f994e5454080000000005f5e10032843d930e5e81792d8b1e12316f75be8b7b11ea18495821e8f9071b550ba9a300000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
              consistencyLevel: "0",
              coreStateCid:
                "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
              payer:
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            },
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            lastDescendantNodeId: 10,
            exerciseResult: {
              _1: "0048a1ac5ea541ed44f9a61179dfaec58136a75abb5452abe328df94cf5c9ed4baca121220c1a084eb6e6da6c74bd5e62fc768f05703a4d0d09b61a2c03802bdb36767a351",
              _2: {
                registrar:
                  "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                owner:
                  "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                emitterId: "0",
                sequence: "2",
                nonce: "3081468693",
                consistencyLevel: "0",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff1025fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f009100000000000000000000000000000000000000000000000000000000000000022c4d4c6a363dd4722e180fe779cc4a17cc49beb0575d3c15b152d477574e7371004f994e5454080000000005f5e10032843d930e5e81792d8b1e12316f75be8b7b11ea18495821e8f9071b550ba9a300000000000000000000000000000000000000000000000000000000000000aa00020000",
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
            offset: 208,
            nodeId: 8,
            contractId:
              "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
            templateId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            },
            actingParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            lastDescendantNodeId: 8,
            exerciseResult:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 208,
            nodeId: 9,
            contractId:
              "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
            templateId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "ChargeMessageFee",
            choiceArgument: {
              payer:
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            },
            actingParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            lastDescendantNodeId: 9,
            exerciseResult:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 208,
            nodeId: 10,
            contractId:
              "0048a1ac5ea541ed44f9a61179dfaec58136a75abb5452abe328df94cf5c9ed4baca121220c1a084eb6e6da6c74bd5e62fc768f05703a4d0d09b61a2c03802bdb36767a351",
            templateId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:Emitter",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              owner:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              emitterId: "0",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "195ff2ae848cab3e1d748c98dabab80029f1734d20b7330c05fe16a9bda60ec4",
              },
              sequence: "3",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            observers: [],
            createdAt: "2026-12-04T15:25:27.180020Z",
            packageName: "wormhole-core",
            representativePackageId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f",
            acsDelta: false,
          },
        },
      ],
      offset: 208,
      synchronizerId:
        "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
      traceContext: {
        traceparent: "00-23a2b15a2c4265d45966fe8c1003f8f8-a4c2a94d80746aa0-03",
        tracestate: null,
      },
      recordTime: "2026-12-04T15:25:27.195280Z",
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
              "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00d25f0dd0078cf10886be407861b696f497831de077f704ffe2588ae0cc0dd52cca1212204ef445e49b4c3e62b66cbda7043320ddcdca4d8e60d79c59e641422fbfe4d13b",
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              transceiverEmitterCid:
                "007fcca2c9262896df678d377a70eed5c8cbb716ce94cd36f40c704a5eb35fc2acca121220fb45078220e2224c92021c41108ded711832994b1521fff625422c64685d58df",
              coreStateCid:
                "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
              ledgerCid:
                "00553ece889ceb8120c78b9ef272d4e4ddd90a7bd5de97d819994b64a33ae684acca1212208cee266f33f8945481bd76692f13cff08a905c5611d8a18fa36a43463a704745",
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
                "002121f65c2c068c564832e3ded0edc847a305a39b19e4f254068111d85fd1d8cdca121220aa59659aa56f5913a1c30fca5a3c70c215be923b6a2cf1864397b7e2a3ff2557",
              ],
              feeAllocation: null,
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "009859c199a00b46025eee552a8b6816df49253eb3508eaea0a57f1451580dd36eca121220d513b3dc68c3221c6bb13f0cc5942b09f35edb8b9687a90f8b17dfb3b63979d4",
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
                  "48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592",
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
        "ntt-private-send-75c30eb700ec9f8dfad5c820671fe3e17fa20cd4dd9a62302cb7ac51427babf1",
      actAs: [
        "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
      ],
      disclosedContracts: [
        {
          templateId:
            "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00d25f0dd0078cf10886be407861b696f497831de077f704ffe2588ae0cc0dd52cca1212204ef445e49b4c3e62b66cbda7043320ddcdca4d8e60d79c59e641422fbfe4d13b",
          createdEventBlob:
            "CgMyLjES0wwKRQDSXw3QB4zxCIa+QHhhtpb0l4Md4Hf3BP/iWIrgzA3VLMoSEiBO9EXkm0w+YrZsvacEMyDdzcpNjmDXnFnmQUIvv+TROxIDbnR0GmYKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6MmYwN2Q3ZGY2N2VlNzVmNmI5NGQzNjI2ODhmNjA0NjQ1MzVhMDU0ZDQ5MmRjMDZiODZjMGE1ZjBhZDgwM2Q5NQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKYwphOl9TZGtOdHRDdXN0b2R5LXMyLWM4MTJhNzZkOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDQ4ZTI1ZmFmNjFjMGNkMTRmZGZlOTBiMDE2YjM0NjEwNjUyOGU3ZjQwYmE3NWJmOTMwNjRkYTFiZThiYTQ1OTIKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKDwoNQgtzZGstbG9jay1zMgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkAwYTdlNjM5YmIzZmI5MDdmODhhOTMxMDQ0NTE0Y2U5MjkzZjhiYjA2ZWMxNGQzNmM4M2VhNmU3OGE3ZjdlNzVhCtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQDRoqGlO03efYV50wQRV7yOFySZxiG76jZheDnm6PvANcoSEiCV9BfcWqXZysN/9tHjTKYHXS/rLvQ7OA3Sjv/SBtZzMgoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZipfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY540soetBhBgBCKgomCiQIARIgXcA6oeLGp/OKidOOKJxLNrHxTsY46AQOYjHBKILOWAUQHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
        {
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:Emitter",
          contractId:
            "007fcca2c9262896df678d377a70eed5c8cbb716ce94cd36f40c704a5eb35fc2acca121220fb45078220e2224c92021c41108ded711832994b1521fff625422c64685d58df",
          createdEventBlob:
            "CgMyLjESngUKRQB/zKLJJiiW32eNN3pw7tXIy7cWzpTNNvQMcEpes1/CrMoSEiD7RQeCIOIiTJICHEEQje1xGDKZSxUh//YlQixkaF1Y3xINd29ybWhvbGUtY29yZRpiCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYAgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMzcwNjdjMDA4NWU4ZjZjMzk2NWY3N2E5YWEyYmI0OTk4NmE4YzA2ODFiYzYxNTU5NzMxYTQ4OGRmZTcyNTlmNQoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZjnsACN60GEGAEIqCiYKJAgBEiC9PK6lCgQ3XDN83vDurLcBq51yF5GvnZKYSfH89T1KPhAe",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
        {
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:CoreState",
          contractId:
            "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
          createdEventBlob:
            "CgMyLjESowkKRQCetxNTmzXcSmoFAuxUPNzhy4thfY6BdB7EEZ8XiU+xaMoSEiAo/J3gnlWfWzQ6UPPbaGPm3e6bmeRuOgG+oDVylt1cQBINd29ybWhvbGUtY29yZRpkCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5+RDBedBhBgBCKgomCiQIARIgOdCHWmG+hXzQSgYt1z71gMLCU6N0Y96nQ78sa7EwPZwQHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
        {
          templateId:
            "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "00553ece889ceb8120c78b9ef272d4e4ddd90a7bd5de97d819994b64a33ae684acca1212208cee266f33f8945481bd76692f13cff08a905c5611d8a18fa36a43463a704745",
          createdEventBlob:
            "CgMyLjESqAUKRQBVPs6InOuBIMeLnvJy1OTd2Qp71d6X2BmZS2SjOuaErMoSEiCM7iZvM/iUVIG9dmkvE8/wipBcVhHYoY+jakNGOnBHRRIDbnR0GmcKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyItICas8CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDQ4ZTI1ZmFmNjFjMGNkMTRmZGZlOTBiMDE2YjM0NjEwNjUyOGU3ZjQwYmE3NWJmOTMwNjRkYTFiZThiYTQ1OTIKEAoOMgwwLjAwMDAwMDAwMDAKBAoCWgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY540soetBhBgBCKgomCiQIARIgIYw17/u3rbpCVy3//MpzHhpyFncQ5M/cDj+aPNV1RdoQHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
          createdEventBlob:
            "CgMyLjES0wMKRQDRoqGlO03efYV50wQRV7yOFySZxiG76jZheDnm6PvANcoSEiCV9BfcWqXZysN/9tHjTKYHXS/rLvQ7OA3Sjv/SBtZzMhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5dtjredBhBgBCKgomCiQIARIgv48LsvlBfvOHYIRHb+lml1L118TwOhC/KLZLKhXJG04QHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "009859c199a00b46025eee552a8b6816df49253eb3508eaea0a57f1451580dd36eca121220d513b3dc68c3221c6bb13f0cc5942b09f35edb8b9687a90f8b17dfb3b63979d4",
          createdEventBlob:
            "CgMyLjESvQUKRQCYWcGZoAtGAl7uVSqLaBbfSSU+s1COrqClfxRRWA3TbsoSEiDVE7PcaMMiHGuxPwzFlCsJ817bi5aHqQ+LF9+ztjl51BINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIu4BausBCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKDwoNQgtzZGstbG9jay1zMipfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5i8xFetBhBgBCKgomCiQIARIgaanubHzzxJRHPsriq9SM4LqNEqsSfYpThTV5aYsHqCkQHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
      ],
      synchronizerId:
        "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
      packageIdSelectionPreference: [
        "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430",
      ],
    },
    flowUrl:
      "/v1/flows/transfer?manager=48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00d25f0dd0078cf10886be407861b696f497831de077f704ffe2588ae0cc0dd52cca1212204ef445e49b4c3e62b66cbda7043320ddcdca4d8e60d79c59e641422fbfe4d13b",
          createdEventBlob:
            "CgMyLjES0wwKRQDSXw3QB4zxCIa+QHhhtpb0l4Md4Hf3BP/iWIrgzA3VLMoSEiBO9EXkm0w+YrZsvacEMyDdzcpNjmDXnFnmQUIvv+TROxIDbnR0GmYKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6MmYwN2Q3ZGY2N2VlNzVmNmI5NGQzNjI2ODhmNjA0NjQ1MzVhMDU0ZDQ5MmRjMDZiODZjMGE1ZjBhZDgwM2Q5NQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKYwphOl9TZGtOdHRDdXN0b2R5LXMyLWM4MTJhNzZkOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDQ4ZTI1ZmFmNjFjMGNkMTRmZGZlOTBiMDE2YjM0NjEwNjUyOGU3ZjQwYmE3NWJmOTMwNjRkYTFiZThiYTQ1OTIKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKDwoNQgtzZGstbG9jay1zMgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkAwYTdlNjM5YmIzZmI5MDdmODhhOTMxMDQ0NTE0Y2U5MjkzZjhiYjA2ZWMxNGQzNmM4M2VhNmU3OGE3ZjdlNzVhCtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQDRoqGlO03efYV50wQRV7yOFySZxiG76jZheDnm6PvANcoSEiCV9BfcWqXZysN/9tHjTKYHXS/rLvQ7OA3Sjv/SBtZzMgoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZipfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY540soetBhBgBCKgomCiQIARIgXcA6oeLGp/OKidOOKJxLNrHxTsY46AQOYjHBKILOWAUQHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            namespace:
              "ntt:2f07d7df67ee75f6b94d362688f60464535a054d492dc06b86c0a5f0ad803d95",
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            nttCustody:
              "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            reserveCustodian:
              "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            chainId: "75",
            managerId: "1",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592",
            },
            transceiverEmitterId: "1",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              id: "sdk-lock-s2",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "0a7e639bb3fb907f88a931044514ce9293f8bb06ec14d36c83ea6e78a7f7e75a",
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
                "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
            },
            paused: false,
            configEpoch: "2",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:Emitter",
          contractId:
            "007fcca2c9262896df678d377a70eed5c8cbb716ce94cd36f40c704a5eb35fc2acca121220fb45078220e2224c92021c41108ded711832994b1521fff625422c64685d58df",
          createdEventBlob:
            "CgMyLjESngUKRQB/zKLJJiiW32eNN3pw7tXIy7cWzpTNNvQMcEpes1/CrMoSEiD7RQeCIOIiTJICHEEQje1xGDKZSxUh//YlQixkaF1Y3xINd29ybWhvbGUtY29yZRpiCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYAgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMzcwNjdjMDA4NWU4ZjZjMzk2NWY3N2E5YWEyYmI0OTk4NmE4YzA2ODFiYzYxNTU5NzMxYTQ4OGRmZTcyNTlmNQoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZjnsACN60GEGAEIqCiYKJAgBEiC9PK6lCgQ3XDN83vDurLcBq51yF5GvnZKYSfH89T1KPhAe",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            owner:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            emitterId: "1",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "37067c0085e8f6c3965f77a9aa2bb49986a8c0681bc61559731a488dfe7259f5",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:CoreState",
          contractId:
            "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
          createdEventBlob:
            "CgMyLjESowkKRQCetxNTmzXcSmoFAuxUPNzhy4thfY6BdB7EEZ8XiU+xaMoSEiAo/J3gnlWfWzQ6UPPbaGPm3e6bmeRuOgG+oDVylt1cQBINd29ybWhvbGUtY29yZRpkCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5+RDBedBhBgBCKgomCiQIARIgOdCHWmG+hXzQSgYt1z71gMLCU6N0Y96nQ78sa7EwPZwQHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
                "SdkFeeInstrumentAdmin-s2-4f1df03a::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s2-9b3970be::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "00553ece889ceb8120c78b9ef272d4e4ddd90a7bd5de97d819994b64a33ae684acca1212208cee266f33f8945481bd76692f13cff08a905c5611d8a18fa36a43463a704745",
          createdEventBlob:
            "CgMyLjESqAUKRQBVPs6InOuBIMeLnvJy1OTd2Qp71d6X2BmZS2SjOuaErMoSEiCM7iZvM/iUVIG9dmkvE8/wipBcVhHYoY+jakNGOnBHRRIDbnR0GmcKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyItICas8CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDQ4ZTI1ZmFmNjFjMGNkMTRmZGZlOTBiMDE2YjM0NjEwNjUyOGU3ZjQwYmE3NWJmOTMwNjRkYTFiZThiYTQ1OTIKEAoOMgwwLjAwMDAwMDAwMDAKBAoCWgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY540soetBhBgBCKgomCiQIARIgIYw17/u3rbpCVy3//MpzHhpyFncQ5M/cDj+aPNV1RdoQHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592",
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
            "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
          createdEventBlob:
            "CgMyLjES0wMKRQDRoqGlO03efYV50wQRV7yOFySZxiG76jZheDnm6PvANcoSEiCV9BfcWqXZysN/9tHjTKYHXS/rLvQ7OA3Sjv/SBtZzMhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5dtjredBhBgBCKgomCiQIARIgv48LsvlBfvOHYIRHb+lml1L118TwOhC/KLZLKhXJG04QHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          },
        },
        {
          role: "custodian TransferPreapproval",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "009859c199a00b46025eee552a8b6816df49253eb3508eaea0a57f1451580dd36eca121220d513b3dc68c3221c6bb13f0cc5942b09f35edb8b9687a90f8b17dfb3b63979d4",
          createdEventBlob:
            "CgMyLjESvQUKRQCYWcGZoAtGAl7uVSqLaBbfSSU+s1COrqClfxRRWA3TbsoSEiDVE7PcaMMiHGuxPwzFlCsJ817bi5aHqQ+LF9+ztjl51BINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIu4BausBCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKDwoNQgtzZGstbG9jay1zMipfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5i8xFetBhBgBCKgomCiQIARIgaanubHzzxJRHPsriq9SM4LqNEqsSfYpThTV5aYsHqCkQHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            owner:
              "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              id: "sdk-lock-s2",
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
            "25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd",
          contractId:
            "00ad1df3246545bb6156e4e5f189a8f72fd26f75960881634263c2dceb82d05467ca1212207da3360a677a6f75bbb572769eb8a9927e22fc8ec4954ec3415c1d9420ec74bf",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
          },
          reserveCustodian:
            "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
            "48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592",
          contractId:
            "00d25f0dd0078cf10886be407861b696f497831de077f704ffe2588ae0cc0dd52cca1212204ef445e49b4c3e62b66cbda7043320ddcdca4d8e60d79c59e641422fbfe4d13b",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "sdk-lock-s2",
          },
          reserveCustodian:
            "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
            "f94f29dfb96906a149d3594576f1b1db5b05e82d6c511d3bf441278a0ce832c5",
          contractId:
            "00e3b6342857201458a664a2c402ce904e1bd00935afc98cd60d82d9e61cd74e61ca1212208a329c126db67ba36605ae8affeae9c97f1c7590a61c9c3ed0a15d75c7837f6f",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "sdk-owned-s2",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
              offset: 200,
              nodeId: 1,
              contractId:
                "002121f65c2c068c564832e3ded0edc847a305a39b19e4f254068111d85fd1d8cdca121220aa59659aa56f5913a1c30fca5a3c70c215be923b6a2cf1864397b7e2a3ff2557",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                  id: "sdk-lock-s2",
                },
                owner:
                  "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
                      "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                      id: "sdk-lock-s2",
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
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              signatories: [
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              observers: [],
              createdAt: "2026-12-04T15:24:53.813443Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIywESBICtlOo=",
      },
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 208,
              nodeId: 6,
              contractId:
                "00072f46b471a9b72db546027a33efe3d17352f21b407b225e416f94612646e38fca1212205b40a5ce06a055c77584c2ad6adc0aa0c7db819cb50e60b3995875162b00b9dc",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                  id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
                },
                owner:
                  "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
                      "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                      id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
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
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              signatories: [
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              observers: [],
              createdAt: "2026-12-04T15:25:27.180020Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI2AESBICtlOo=",
      },
    ],
    transaction: {
      updateId:
        "1220e89c0dbbe0055a57c097938e9a13ba8f998ef3d5708d084e264537c6a0a2bc34",
      commandId:
        "ntt-private-send-75c30eb700ec9f8dfad5c820671fe3e17fa20cd4dd9a62302cb7ac51427babf1",
      workflowId: "",
      effectiveAt: "2026-12-04T15:25:27.607504Z",
      events: [
        {
          ExercisedEvent: {
            offset: 211,
            nodeId: 0,
            contractId:
              "00d25f0dd0078cf10886be407861b696f497831de077f704ffe2588ae0cc0dd52cca1212204ef445e49b4c3e62b66cbda7043320ddcdca4d8e60d79c59e641422fbfe4d13b",
            templateId:
              "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              transceiverEmitterCid:
                "007fcca2c9262896df678d377a70eed5c8cbb716ce94cd36f40c704a5eb35fc2acca121220fb45078220e2224c92021c41108ded711832994b1521fff625422c64685d58df",
              coreStateCid:
                "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
              ledgerCid:
                "00553ece889ceb8120c78b9ef272d4e4ddd90a7bd5de97d819994b64a33ae684acca1212208cee266f33f8945481bd76692f13cff08a905c5611d8a18fa36a43463a704745",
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
                "002121f65c2c068c564832e3ded0edc847a305a39b19e4f254068111d85fd1d8cdca121220aa59659aa56f5913a1c30fca5a3c70c215be923b6a2cf1864397b7e2a3ff2557",
              ],
              feeAllocation: null,
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "009859c199a00b46025eee552a8b6816df49253eb3508eaea0a57f1451580dd36eca121220d513b3dc68c3221c6bb13f0cc5942b09f35edb8b9687a90f8b17dfb3b63979d4",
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
                  "48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592",
              },
              expectedRecipientManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              },
            },
            actingParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            lastDescendantNodeId: 16,
            exerciseResult: {
              registrar:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              owner:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              emitterId: "1",
              sequence: "2",
              nonce: "7",
              consistencyLevel: "0",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff1048e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f009100000000000000000000000000000000000000000000000000000000000000022c4d4c6a363dd4722e180fe779cc4a17cc49beb0575d3c15b152d477574e7371004f994e5454080000000008f0d1800a7e639bb3fb907f88a931044514ce9293f8bb06ec14d36c83ea6e78a7f7e75a00000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
            },
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 211,
            nodeId: 4,
            contractId:
              "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "55ba4deb0ad4662c4168b39859738a0e91388d252286480c7331b3f71a517281:Splice.Api.Token.TransferInstructionV1:TransferFactory",
            choice: "TransferFactory_Transfer",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              transfer: {
                sender:
                  "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                receiver:
                  "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                amount: "1.5000000000",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                  id: "sdk-lock-s2",
                },
                requestedAt: "2026-12-04T15:25:27.607504Z",
                executeBefore: "2026-12-05T15:25:27.607504Z",
                inputHoldingCids: [
                  "002121f65c2c068c564832e3ded0edc847a305a39b19e4f254068111d85fd1d8cdca121220aa59659aa56f5913a1c30fca5a3c70c215be923b6a2cf1864397b7e2a3ff2557",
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
                        "009859c199a00b46025eee552a8b6816df49253eb3508eaea0a57f1451580dd36eca121220d513b3dc68c3221c6bb13f0cc5942b09f35edb8b9687a90f8b17dfb3b63979d4",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            lastDescendantNodeId: 9,
            exerciseResult: {
              output: {
                tag: "TransferInstructionResult_Completed",
                value: {
                  receiverHoldingCids: [
                    "00e8ec5d9e8b83cedeeb4841dca5094aa15de95f802b026f67c5b95d2dc342bff9ca12122048f27be4efeededcfb3b7a02992c4a03a7d54c29ac2d10d8b2b7157d963b5512",
                  ],
                },
              },
              senderChangeCids: [
                "00e7906a28cbc2f9e6c25588db0f4951464d993b0d825d08ebf28d7734efcd01d0ca12122047de21ed60c62249a7739b993071bf8b5780705e55d425744669b60d8a9a1a5c",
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
            offset: 211,
            nodeId: 6,
            contractId:
              "002121f65c2c068c564832e3ded0edc847a305a39b19e4f254068111d85fd1d8cdca121220aa59659aa56f5913a1c30fca5a3c70c215be923b6a2cf1864397b7e2a3ff2557",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            interfaceId:
              "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
            choice: "Archive",
            choiceArgument: {},
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
            offset: 211,
            nodeId: 7,
            contractId:
              "00e7906a28cbc2f9e6c25588db0f4951464d993b0d825d08ebf28d7734efcd01d0ca12122047de21ed60c62249a7739b993071bf8b5780705e55d425744669b60d8a9a1a5c",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                id: "sdk-lock-s2",
              },
              owner:
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              amount: "98.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            observers: [],
            createdAt: "2026-12-04T15:25:27.607504Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
        {
          ExercisedEvent: {
            offset: 211,
            nodeId: 8,
            contractId:
              "009859c199a00b46025eee552a8b6816df49253eb3508eaea0a57f1451580dd36eca121220d513b3dc68c3221c6bb13f0cc5942b09f35edb8b9687a90f8b17dfb3b63979d4",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
            interfaceId: null,
            choice: "TransferPreapproval_Receive",
            choiceArgument: {
              receiver:
                "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              amount: "1.5000000000",
              expectedInstrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                id: "sdk-lock-s2",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            lastDescendantNodeId: 9,
            exerciseResult:
              "00e8ec5d9e8b83cedeeb4841dca5094aa15de95f802b026f67c5b95d2dc342bff9ca12122048f27be4efeededcfb3b7a02992c4a03a7d54c29ac2d10d8b2b7157d963b5512",
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 211,
            nodeId: 9,
            contractId:
              "00e8ec5d9e8b83cedeeb4841dca5094aa15de95f802b026f67c5b95d2dc342bff9ca12122048f27be4efeededcfb3b7a02992c4a03a7d54c29ac2d10d8b2b7157d963b5512",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                id: "sdk-lock-s2",
              },
              owner:
                "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              amount: "1.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            observers: [],
            createdAt: "2026-12-04T15:25:27.607504Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 211,
            nodeId: 11,
            contractId:
              "00553ece889ceb8120c78b9ef272d4e4ddd90a7bd5de97d819994b64a33ae684acca1212208cee266f33f8945481bd76692f13cff08a905c5611d8a18fa36a43463a704745",
            templateId:
              "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Ledger:LockedLedger",
            interfaceId: null,
            choice: "Credit",
            choiceArgument: {
              amount: "1.5000000000",
              newCustodyHoldingCids: [
                "00e8ec5d9e8b83cedeeb4841dca5094aa15de95f802b026f67c5b95d2dc342bff9ca12122048f27be4efeededcfb3b7a02992c4a03a7d54c29ac2d10d8b2b7157d963b5512",
              ],
            },
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            lastDescendantNodeId: 12,
            exerciseResult:
              "0021b96285701fbf99ea5f2dd66d316d213242bf482b313c198ab316eb9c1a9821ca121220cc7e1894b90452edd320d5b2471672a07fe48fb1a7265473abd9fe3969a11e56",
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 211,
            nodeId: 12,
            contractId:
              "0021b96285701fbf99ea5f2dd66d316d213242bf482b313c198ab316eb9c1a9821ca121220cc7e1894b90452edd320d5b2471672a07fe48fb1a7265473abd9fe3969a11e56",
            templateId:
              "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Ledger:LockedLedger",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              admin:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592",
              },
              balance: "1.5000000000",
              custodyHoldingCids: [
                "00e8ec5d9e8b83cedeeb4841dca5094aa15de95f802b026f67c5b95d2dc342bff9ca12122048f27be4efeededcfb3b7a02992c4a03a7d54c29ac2d10d8b2b7157d963b5512",
              ],
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            observers: [],
            createdAt: "2026-12-04T15:25:27.607504Z",
            packageName: "ntt",
            representativePackageId:
              "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 211,
            nodeId: 13,
            contractId:
              "007fcca2c9262896df678d377a70eed5c8cbb716ce94cd36f40c704a5eb35fc2acca121220fb45078220e2224c92021c41108ded711832994b1521fff625422c64685d58df",
            templateId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:Emitter",
            interfaceId: null,
            choice: "PublishMessage",
            choiceArgument: {
              nonce: "7",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff1048e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f009100000000000000000000000000000000000000000000000000000000000000022c4d4c6a363dd4722e180fe779cc4a17cc49beb0575d3c15b152d477574e7371004f994e5454080000000008f0d1800a7e639bb3fb907f88a931044514ce9293f8bb06ec14d36c83ea6e78a7f7e75a00000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
              consistencyLevel: "0",
              coreStateCid:
                "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
              payer:
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            },
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            lastDescendantNodeId: 16,
            exerciseResult: {
              _1: "0044daba405107a5465937cf885f6aac8876682b855cff414c635dd8a636635eb6ca12122038a996172ac385311d8983665752ed58e5fba65e47a9e79b7c50f70db1ed2afd",
              _2: {
                registrar:
                  "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                owner:
                  "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                emitterId: "1",
                sequence: "2",
                nonce: "7",
                consistencyLevel: "0",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff1048e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f009100000000000000000000000000000000000000000000000000000000000000022c4d4c6a363dd4722e180fe779cc4a17cc49beb0575d3c15b152d477574e7371004f994e5454080000000008f0d1800a7e639bb3fb907f88a931044514ce9293f8bb06ec14d36c83ea6e78a7f7e75a00000000000000000000000000000000000000000000000000000000000000aa00020000",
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
            offset: 211,
            nodeId: 14,
            contractId:
              "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
            templateId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            },
            actingParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            lastDescendantNodeId: 14,
            exerciseResult:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 211,
            nodeId: 15,
            contractId:
              "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
            templateId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "ChargeMessageFee",
            choiceArgument: {
              payer:
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            },
            actingParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            lastDescendantNodeId: 15,
            exerciseResult:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 211,
            nodeId: 16,
            contractId:
              "0044daba405107a5465937cf885f6aac8876682b855cff414c635dd8a636635eb6ca12122038a996172ac385311d8983665752ed58e5fba65e47a9e79b7c50f70db1ed2afd",
            templateId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:Emitter",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              owner:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              emitterId: "1",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "37067c0085e8f6c3965f77a9aa2bb49986a8c0681bc61559731a488dfe7259f5",
              },
              sequence: "3",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            observers: [],
            createdAt: "2026-12-04T15:25:27.607504Z",
            packageName: "wormhole-core",
            representativePackageId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f",
            acsDelta: false,
          },
        },
      ],
      offset: 211,
      synchronizerId:
        "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
      traceContext: {
        traceparent: "00-7ca08582a1dbc7b8a9826f0fc076ee22-4ec84b7f7141b25d-03",
        tracestate: null,
      },
      recordTime: "2026-12-04T15:25:27.625219Z",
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
              "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00ad1df3246545bb6156e4e5f189a8f72fd26f75960881634263c2dceb82d05467ca1212207da3360a677a6f75bbb572769eb8a9927e22fc8ec4954ec3415c1d9420ec74bf",
            choice: "Mint",
            choiceArgument: {
              executor:
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              coreStateCid:
                "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
              replayNodeCid:
                "00c838e10e8f5e3d91b3f8a000380a41d5d5deb4c5eb693fe574759d7c89efdb23ca12122011c1ebe457390452ee7a9d3112aab351fab31270a3c16053fc794cbe9eec85ec",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "0100000000010025d49a97246da8f285ca9a5bbf855e7165f6228f288e11a478f3151745918bab4cc4ac9c1b58ece6d529fa6d366c8000b9fec940110b2062c01d52d025dcd6a4016b12db61000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661d07bf71f38c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd0091000000000000000000000000000000000000000000000000000661d07bf71f3800000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd2c4d4c6a363dd4722e180fe779cc4a17cc49beb0575d3c15b152d477574e7371004b0000",
              },
              recipient:
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              depositPreapprovalCid:
                "009489eeccaaf8267526a7b1f5d13f32e1b75d075ebdbaa44c5b803d65a5435e10ca121220444d87c368d236abb9e779325de82d20a672a25d36f39581e6bb28976f85235a",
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
        "ntt-private-redeem-24a7b798eba5cd64f81fdc8c4dec5909d2e21ba48958ce5af470eeb47012d4e0",
      actAs: [
        "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
      ],
      disclosedContracts: [
        {
          templateId:
            "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00ad1df3246545bb6156e4e5f189a8f72fd26f75960881634263c2dceb82d05467ca1212207da3360a677a6f75bbb572769eb8a9927e22fc8ec4954ec3415c1d9420ec74bf",
          createdEventBlob:
            "CgMyLjES6g0KRQCtHfMkZUW7YVbk5fGJqPcv0m91lgiBY0JjwtzrgtBUZ8oSEiB9ozYKZ3pvdbu1cnaeuKmSfiL8jsSVTsNBXB2UIOx0vxIDbnR0GmYKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6ZmY5NjU3ZTQzNzlkYWIzYzg2MWFmN2Y4MWM2YTJmMzBhZjUyZTAyOTMwYzk0NDgyODUxMTk0YTk3MTkwOGYzNApiCmA6XlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKYgpgOl5TZGtCdXJuQWRtaW4tczItNDBiNWYwNGI6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMjVmYzkxZjAwOTAwYzlkNTIxYWYwNjEwZDJmYjJkYmNkZDY2ZjU0ZmVjNzA0ZGQwZDFkMzBhYzM2M2ZlNmFmZAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKUQpPQk13b3JtaG9sZS1udHQ6YWNjNDQ0NjhmZmFjNDMxN2VlMzZlOWFlYjQxMjU2ODdlZjkxN2RiOTYxY2YwNjQyYmQ3ZWM1YmZkNTEyNzI1MAoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAMzI4NDNkOTMwZTVlODE3OTJkOGIxZTEyMzE2Zjc1YmU4YjdiMTFlYTE4NDk1ODIxZThmOTA3MWI1NTBiYTlhMwrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUA0aKhpTtN3n2FedMEEVe8jhckmcYhu+o2YXg55uj7wDXKEhIglfQX3Fql2crDf/bR40ymB10v6y70OzgN0o7/0gbWczIKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmOUgfCnrQYQYAQioKJgokCAESICJT/iqEPs5UptRogWlFsLxhqNCqbRIy189iue4D4UOUEB4=",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
        {
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:CoreState",
          contractId:
            "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
          createdEventBlob:
            "CgMyLjESowkKRQCetxNTmzXcSmoFAuxUPNzhy4thfY6BdB7EEZ8XiU+xaMoSEiAo/J3gnlWfWzQ6UPPbaGPm3e6bmeRuOgG+oDVylt1cQBINd29ybWhvbGUtY29yZRpkCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5+RDBedBhBgBCKgomCiQIARIgOdCHWmG+hXzQSgYt1z71gMLCU6N0Y96nQ78sa7EwPZwQHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
        {
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.Replay:ReplayNode",
          contractId:
            "00c838e10e8f5e3d91b3f8a000380a41d5d5deb4c5eb693fe574759d7c89efdb23ca12122011c1ebe457390452ee7a9d3112aab351fab31270a3c16053fc794cbe9eec85ec",
          createdEventBlob:
            "CgMyLjESsAUKRQDIOOEOj149kbP4oAA4CkHV1d60xetpP+V0dZ18ie/bI8oSEiARwevkVzkEUu56nTESqrNR+rMScKPBYFP8eUy+nuyF7BINd29ybWhvbGUtY29yZRpmCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlItECas4CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKSApGQkRudHQ6ZmY5NjU3ZTQzNzlkYWIzYzg2MWFmN2Y4MWM2YTJmMzBhZjUyZTAyOTMwYzk0NDgyODUxMTk0YTk3MTkwOGYzNAocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAAoKCghqBgoECgJiACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZjniAAJ60GEGAEIqCiYKJAgBEiATMJa+km/vCrbDsZKqnMRO10f6AKv9Q4XfiRnVkfVEeBAe",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
        {
          templateId:
            "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Deposit:DepositPreapproval",
          contractId:
            "009489eeccaaf8267526a7b1f5d13f32e1b75d075ebdbaa44c5b803d65a5435e10ca121220444d87c368d236abb9e779325de82d20a672a25d36f39581e6bb28976f85235a",
          createdEventBlob:
            "CgMyLjES4wUKRQCUie7MqvgmdSansfXRPzLht10HXr26pExbgD1lpUNeEMoSEiBETYfDaNI2q7nneTJd6C0gpnKiXTbzlYHmuyiXb4UjWhIDbnR0Gm4KQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSB0RlcG9zaXQaEkRlcG9zaXRQcmVhcHByb3ZhbCKrAmqoAgpdCls6WVNka1VzZXItczItMDVlOGIxMDc6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCsYBCsMBasABCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgpRCk9CTXdvcm1ob2xlLW50dDphY2M0NDQ2OGZmYWM0MzE3ZWUzNmU5YWViNDEyNTY4N2VmOTE3ZGI5NjFjZjA2NDJiZDdlYzViZmQ1MTI3MjUwKllTZGtVc2VyLXMyLTA1ZThiMTA3OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZjJnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0Zjl8d1B60GEGAEIqCiYKJAgBEiBWNJnqyUUbalGyxjBawS65dvDp1FO4CPSAvuQznOfq/xAe",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
          createdEventBlob:
            "CgMyLjES0wMKRQDRoqGlO03efYV50wQRV7yOFySZxiG76jZheDnm6PvANcoSEiCV9BfcWqXZysN/9tHjTKYHXS/rLvQ7OA3Sjv/SBtZzMhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5dtjredBhBgBCKgomCiQIARIgv48LsvlBfvOHYIRHb+lml1L118TwOhC/KLZLKhXJG04QHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
      ],
      synchronizerId:
        "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
      packageIdSelectionPreference: [
        "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430",
      ],
    },
    flowUrl:
      "/v1/flows/mint?manager=25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd&digest=24a7b798eba5cd64f81fdc8c4dec5909d2e21ba48958ce5af470eeb47012d4e0&recipient=SdkUser-s2-05e8b107%3A%3A122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
    flow: {
      flow: "mint",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00ad1df3246545bb6156e4e5f189a8f72fd26f75960881634263c2dceb82d05467ca1212207da3360a677a6f75bbb572769eb8a9927e22fc8ec4954ec3415c1d9420ec74bf",
          createdEventBlob:
            "CgMyLjES6g0KRQCtHfMkZUW7YVbk5fGJqPcv0m91lgiBY0JjwtzrgtBUZ8oSEiB9ozYKZ3pvdbu1cnaeuKmSfiL8jsSVTsNBXB2UIOx0vxIDbnR0GmYKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6ZmY5NjU3ZTQzNzlkYWIzYzg2MWFmN2Y4MWM2YTJmMzBhZjUyZTAyOTMwYzk0NDgyODUxMTk0YTk3MTkwOGYzNApiCmA6XlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKYgpgOl5TZGtCdXJuQWRtaW4tczItNDBiNWYwNGI6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMjVmYzkxZjAwOTAwYzlkNTIxYWYwNjEwZDJmYjJkYmNkZDY2ZjU0ZmVjNzA0ZGQwZDFkMzBhYzM2M2ZlNmFmZAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKUQpPQk13b3JtaG9sZS1udHQ6YWNjNDQ0NjhmZmFjNDMxN2VlMzZlOWFlYjQxMjU2ODdlZjkxN2RiOTYxY2YwNjQyYmQ3ZWM1YmZkNTEyNzI1MAoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAMzI4NDNkOTMwZTVlODE3OTJkOGIxZTEyMzE2Zjc1YmU4YjdiMTFlYTE4NDk1ODIxZThmOTA3MWI1NTBiYTlhMwrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUA0aKhpTtN3n2FedMEEVe8jhckmcYhu+o2YXg55uj7wDXKEhIglfQX3Fql2crDf/bR40ymB10v6y70OzgN0o7/0gbWczIKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmOUgfCnrQYQYAQioKJgokCAESICJT/iqEPs5UptRogWlFsLxhqNCqbRIy189iue4D4UOUEB4=",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            namespace:
              "ntt:ff9657e4379dab3c861af7f81c6a2f30af52e02930c94482851194a971908f34",
            admin:
              "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            nttCustody:
              "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            reserveCustodian:
              "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            chainId: "75",
            managerId: "0",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd",
            },
            transceiverEmitterId: "0",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
            },
            tokenConfig: "BurnMint",
            tokenDecimals: "8",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "32843d930e5e81792d8b1e12316f75be8b7b11ea18495821e8f9071b550ba9a3",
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
                "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
            },
            paused: false,
            configEpoch: "1",
          },
        },
        {
          role: "CoreState",
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:CoreState",
          contractId:
            "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
          createdEventBlob:
            "CgMyLjESowkKRQCetxNTmzXcSmoFAuxUPNzhy4thfY6BdB7EEZ8XiU+xaMoSEiAo/J3gnlWfWzQ6UPPbaGPm3e6bmeRuOgG+oDVylt1cQBINd29ybWhvbGUtY29yZRpkCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5+RDBedBhBgBCKgomCiQIARIgOdCHWmG+hXzQSgYt1z71gMLCU6N0Y96nQ78sa7EwPZwQHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
                "SdkFeeInstrumentAdmin-s2-4f1df03a::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s2-9b3970be::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "covering ReplayNode",
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.Replay:ReplayNode",
          contractId:
            "00c838e10e8f5e3d91b3f8a000380a41d5d5deb4c5eb693fe574759d7c89efdb23ca12122011c1ebe457390452ee7a9d3112aab351fab31270a3c16053fc794cbe9eec85ec",
          createdEventBlob:
            "CgMyLjESsAUKRQDIOOEOj149kbP4oAA4CkHV1d60xetpP+V0dZ18ie/bI8oSEiARwevkVzkEUu56nTESqrNR+rMScKPBYFP8eUy+nuyF7BINd29ybWhvbGUtY29yZRpmCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlItECas4CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKSApGQkRudHQ6ZmY5NjU3ZTQzNzlkYWIzYzg2MWFmN2Y4MWM2YTJmMzBhZjUyZTAyOTMwYzk0NDgyODUxMTk0YTk3MTkwOGYzNAocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAAoKCghqBgoECgJiACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZjniAAJ60GEGAEIqCiYKJAgBEiATMJa+km/vCrbDsZKqnMRO10f6AKv9Q4XfiRnVkfVEeBAe",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            consumer:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            namespace:
              "ntt:ff9657e4379dab3c861af7f81c6a2f30af52e02930c94482851194a971908f34",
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
            "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Deposit:DepositPreapproval",
          contractId:
            "009489eeccaaf8267526a7b1f5d13f32e1b75d075ebdbaa44c5b803d65a5435e10ca121220444d87c368d236abb9e779325de82d20a672a25d36f39581e6bb28976f85235a",
          createdEventBlob:
            "CgMyLjES4wUKRQCUie7MqvgmdSansfXRPzLht10HXr26pExbgD1lpUNeEMoSEiBETYfDaNI2q7nneTJd6C0gpnKiXTbzlYHmuyiXb4UjWhIDbnR0Gm4KQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSB0RlcG9zaXQaEkRlcG9zaXRQcmVhcHByb3ZhbCKrAmqoAgpdCls6WVNka1VzZXItczItMDVlOGIxMDc6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCsYBCsMBasABCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgpRCk9CTXdvcm1ob2xlLW50dDphY2M0NDQ2OGZmYWM0MzE3ZWUzNmU5YWViNDEyNTY4N2VmOTE3ZGI5NjFjZjA2NDJiZDdlYzViZmQ1MTI3MjUwKllTZGtVc2VyLXMyLTA1ZThiMTA3OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZjJnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0Zjl8d1B60GEGAEIqCiYKJAgBEiBWNJnqyUUbalGyxjBawS65dvDp1FO4CPSAvuQznOfq/xAe",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            owner:
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
            },
          },
        },
        {
          role: "committed canonical CoinFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
          createdEventBlob:
            "CgMyLjES0wMKRQDRoqGlO03efYV50wQRV7yOFySZxiG76jZheDnm6PvANcoSEiCV9BfcWqXZysN/9tHjTKYHXS/rLvQ7OA3Sjv/SBtZzMhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5dtjredBhBgBCKgomCiQIARIgv48LsvlBfvOHYIRHb+lml1L118TwOhC/KLZLKhXJG04QHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd",
          contractId:
            "00ad1df3246545bb6156e4e5f189a8f72fd26f75960881634263c2dceb82d05467ca1212207da3360a677a6f75bbb572769eb8a9927e22fc8ec4954ec3415c1d9420ec74bf",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
          },
          reserveCustodian:
            "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
            "48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592",
          contractId:
            "00d25f0dd0078cf10886be407861b696f497831de077f704ffe2588ae0cc0dd52cca1212204ef445e49b4c3e62b66cbda7043320ddcdca4d8e60d79c59e641422fbfe4d13b",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "sdk-lock-s2",
          },
          reserveCustodian:
            "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
            "f94f29dfb96906a149d3594576f1b1db5b05e82d6c511d3bf441278a0ce832c5",
          contractId:
            "00e3b6342857201458a664a2c402ce904e1bd00935afc98cd60d82d9e61cd74e61ca1212208a329c126db67ba36605ae8affeae9c97f1c7590a61c9c3ed0a15d75c7837f6f",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "sdk-owned-s2",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
              offset: 200,
              nodeId: 1,
              contractId:
                "002121f65c2c068c564832e3ded0edc847a305a39b19e4f254068111d85fd1d8cdca121220aa59659aa56f5913a1c30fca5a3c70c215be923b6a2cf1864397b7e2a3ff2557",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                  id: "sdk-lock-s2",
                },
                owner:
                  "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
                      "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                      id: "sdk-lock-s2",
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
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              signatories: [
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              observers: [],
              createdAt: "2026-12-04T15:24:53.813443Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIywESBNcTOWI=",
      },
    ],
    transaction: {
      updateId:
        "12207caf98257a0f1055a92ef6c8a33341e5e9036f68000fdab3569f5e20027c1103",
      commandId:
        "ntt-private-redeem-24a7b798eba5cd64f81fdc8c4dec5909d2e21ba48958ce5af470eeb47012d4e0",
      workflowId: "",
      effectiveAt: "2026-12-04T15:25:21.178749Z",
      events: [
        {
          ExercisedEvent: {
            offset: 203,
            nodeId: 0,
            contractId:
              "00ad1df3246545bb6156e4e5f189a8f72fd26f75960881634263c2dceb82d05467ca1212207da3360a677a6f75bbb572769eb8a9927e22fc8ec4954ec3415c1d9420ec74bf",
            templateId:
              "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Mint",
            choiceArgument: {
              executor:
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              coreStateCid:
                "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
              replayNodeCid:
                "00c838e10e8f5e3d91b3f8a000380a41d5d5deb4c5eb693fe574759d7c89efdb23ca12122011c1ebe457390452ee7a9d3112aab351fab31270a3c16053fc794cbe9eec85ec",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "0100000000010025d49a97246da8f285ca9a5bbf855e7165f6228f288e11a478f3151745918bab4cc4ac9c1b58ece6d529fa6d366c8000b9fec940110b2062c01d52d025dcd6a4016b12db61000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661d07bf71f38c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd0091000000000000000000000000000000000000000000000000000661d07bf71f3800000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd2c4d4c6a363dd4722e180fe779cc4a17cc49beb0575d3c15b152d477574e7371004b0000",
              },
              recipient:
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              depositPreapprovalCid:
                "009489eeccaaf8267526a7b1f5d13f32e1b75d075ebdbaa44c5b803d65a5435e10ca121220444d87c368d236abb9e779325de82d20a672a25d36f39581e6bb28976f85235a",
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
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
                  "2c4d4c6a363dd4722e180fe779cc4a17cc49beb0575d3c15b152d477574e7371",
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
            offset: 203,
            nodeId: 1,
            contractId:
              "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
            templateId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            },
            actingParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            lastDescendantNodeId: 1,
            exerciseResult:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 203,
            nodeId: 2,
            contractId:
              "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
            templateId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "VerifyAndConsumeVAA",
            choiceArgument: {
              encodedVAA: {
                tag: "EncodedVaa",
                value:
                  "0100000000010025d49a97246da8f285ca9a5bbf855e7165f6228f288e11a478f3151745918bab4cc4ac9c1b58ece6d529fa6d366c8000b9fec940110b2062c01d52d025dcd6a4016b12db61000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661d07bf71f38c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd0091000000000000000000000000000000000000000000000000000661d07bf71f3800000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd2c4d4c6a363dd4722e180fe779cc4a17cc49beb0575d3c15b152d477574e7371004b0000",
              },
              consumer:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              namespace:
                "ntt:ff9657e4379dab3c861af7f81c6a2f30af52e02930c94482851194a971908f34",
              replayNodeCid:
                "00c838e10e8f5e3d91b3f8a000380a41d5d5deb4c5eb693fe574759d7c89efdb23ca12122011c1ebe457390452ee7a9d3112aab351fab31270a3c16053fc794cbe9eec85ec",
            },
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
                        "25d49a97246da8f285ca9a5bbf855e7165f6228f288e11a478f3151745918bab",
                    },
                    s: {
                      tag: "EcdsaSignatureS",
                      value:
                        "4cc4ac9c1b58ece6d529fa6d366c8000b9fec940110b2062c01d52d025dcd6a4",
                    },
                    v: "1",
                  },
                ],
                timestamp: "1796397921",
                nonce: "0",
                emitterChain: "2",
                emitterAddress: {
                  tag: "EmitterAddress",
                  value:
                    "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                },
                sequence: {
                  tag: "VaaSequence",
                  value: "000661d07bf71f38",
                },
                consistencyLevel: "200",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd0091000000000000000000000000000000000000000000000000000661d07bf71f3800000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd2c4d4c6a363dd4722e180fe779cc4a17cc49beb0575d3c15b152d477574e7371004b0000",
                },
                body: {
                  tag: "HexBytes",
                  value:
                    "6b12db61000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661d07bf71f38c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd0091000000000000000000000000000000000000000000000000000661d07bf71f3800000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd2c4d4c6a363dd4722e180fe779cc4a17cc49beb0575d3c15b152d477574e7371004b0000",
                },
                hash: {
                  tag: "VaaDigest",
                  value:
                    "24a7b798eba5cd64f81fdc8c4dec5909d2e21ba48958ce5af470eeb47012d4e0",
                },
              },
              _2: "005bb0a859744e95365269f589a8f2e675f3cfcd48736ed93663a648659cf05161ca1212204ee2367d466047b57253851de02b095bf0f0f700a1b1f6b04c5f5ea141a2fb9b",
            },
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 203,
            nodeId: 4,
            contractId:
              "00c838e10e8f5e3d91b3f8a000380a41d5d5deb4c5eb693fe574759d7c89efdb23ca12122011c1ebe457390452ee7a9d3112aab351fab31270a3c16053fc794cbe9eec85ec",
            templateId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.Replay:ReplayNode",
            interfaceId: null,
            choice: "ConsumeDigest",
            choiceArgument: {
              digest: {
                tag: "VaaDigest",
                value:
                  "24a7b798eba5cd64f81fdc8c4dec5909d2e21ba48958ce5af470eeb47012d4e0",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            lastDescendantNodeId: 5,
            exerciseResult:
              "005bb0a859744e95365269f589a8f2e675f3cfcd48736ed93663a648659cf05161ca1212204ee2367d466047b57253851de02b095bf0f0f700a1b1f6b04c5f5ea141a2fb9b",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 203,
            nodeId: 5,
            contractId:
              "005bb0a859744e95365269f589a8f2e675f3cfcd48736ed93663a648659cf05161ca1212204ee2367d466047b57253851de02b095bf0f0f700a1b1f6b04c5f5ea141a2fb9b",
            templateId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.Replay:ReplayNode",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              consumer:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              namespace:
                "ntt:ff9657e4379dab3c861af7f81c6a2f30af52e02930c94482851194a971908f34",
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
                        "24a7b798eba5cd64f81fdc8c4dec5909d2e21ba48958ce5af470eeb47012d4e0",
                    },
                    {},
                  ],
                ],
              },
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            observers: [],
            createdAt: "2026-12-04T15:25:21.178749Z",
            packageName: "wormhole-core",
            representativePackageId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 203,
            nodeId: 7,
            contractId:
              "009489eeccaaf8267526a7b1f5d13f32e1b75d075ebdbaa44c5b803d65a5435e10ca121220444d87c368d236abb9e779325de82d20a672a25d36f39581e6bb28976f85235a",
            templateId:
              "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Deposit:DepositPreapproval",
            interfaceId: null,
            choice: "Deposit",
            choiceArgument: {
              amount: "2.5000000000",
              factoryCid:
                "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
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
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
            offset: 203,
            nodeId: 8,
            contractId:
              "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "9cc2cbc838ef38dc2c7f34014c9c452bcf71b8e2a4f939235fc0b5d0924b185e:Splice.Api.Token.BurnMintV1:BurnMintFactory",
            choice: "BurnMintFactory_BurnMint",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
              },
              inputHoldingCids: [],
              outputs: [
                {
                  owner:
                    "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                  amount: "2.5000000000",
                  context: {
                    values: {},
                  },
                },
              ],
              extraActors: [
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            lastDescendantNodeId: 9,
            exerciseResult: {
              outputCids: [
                "008f43d2ec8fc34aa20b762aaff2e5903812037aaec67161196b94998a85a18debca1212204811d8702803f948aa6bef0f1f03e8296e2511aa2bfe7fbee5efb0c9743f98a5",
              ],
            },
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 203,
            nodeId: 9,
            contractId:
              "008f43d2ec8fc34aa20b762aaff2e5903812037aaec67161196b94998a85a18debca1212204811d8702803f948aa6bef0f1f03e8296e2511aa2bfe7fbee5efb0c9743f98a5",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
              },
              owner:
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              amount: "2.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            observers: [],
            createdAt: "2026-12-04T15:25:21.178749Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
      ],
      offset: 203,
      synchronizerId:
        "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
      traceContext: {
        traceparent: "00-6046ec41271d8d430c67327e67a7147f-6de07af31f30133e-03",
        tracestate: null,
      },
      recordTime: "2026-12-04T15:25:21.203133Z",
      externalTransactionHash: null,
      paidTrafficCost: 0,
      transactionHash: null,
    },
    vaa: "0100000000010025d49a97246da8f285ca9a5bbf855e7165f6228f288e11a478f3151745918bab4cc4ac9c1b58ece6d529fa6d366c8000b9fec940110b2062c01d52d025dcd6a4016b12db61000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661d07bf71f38c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd0091000000000000000000000000000000000000000000000000000661d07bf71f3800000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd2c4d4c6a363dd4722e180fe779cc4a17cc49beb0575d3c15b152d477574e7371004b0000",
  },
  release: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00d25f0dd0078cf10886be407861b696f497831de077f704ffe2588ae0cc0dd52cca1212204ef445e49b4c3e62b66cbda7043320ddcdca4d8e60d79c59e641422fbfe4d13b",
            choice: "Release",
            choiceArgument: {
              executor:
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              coreStateCid:
                "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
              replayNodeCid:
                "006c92f4361af98ddbe40a9e345c0e18bdcffde0b7cc365fa62101c7032585a167ca121220ab7e161f65f3d7e8ba4e4aed81b3ff1ac69355e9dc4400e700af1f7d8743c810",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "01000000000100304dda7b2b8156099e6994aff81a672f379fe333a9fbc7a09bcac3d8f234be800f4c91139c19deeda943de7892b328977541e452ce0ad9bb5fd94b9ac44c2df5016b12db68000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661d07c601bc4c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba45920091000000000000000000000000000000000000000000000000000661d07c601bc400000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd2c4d4c6a363dd4722e180fe779cc4a17cc49beb0575d3c15b152d477574e7371004b0000",
              },
              recipient:
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ledgerCid:
                "0021b96285701fbf99ea5f2dd66d316d213242bf482b313c198ab316eb9c1a9821ca121220cc7e1894b90452edd320d5b2471672a07fe48fb1a7265473abd9fe3969a11e56",
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "005f993716ffc019e91030432114ed8ffd7e303bf1e8b030566979400e15ad2488ca1212200cb612065e209b7d414650fec2c8e7942c50113388341c611a1363572b919fff",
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
        "ntt-private-redeem-4781ab6836fdaee07ebd4f61d5bf986641d7fbf6d9166f5fbaef79f64dd25d07",
      actAs: [
        "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
      ],
      disclosedContracts: [
        {
          templateId:
            "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00d25f0dd0078cf10886be407861b696f497831de077f704ffe2588ae0cc0dd52cca1212204ef445e49b4c3e62b66cbda7043320ddcdca4d8e60d79c59e641422fbfe4d13b",
          createdEventBlob:
            "CgMyLjES0wwKRQDSXw3QB4zxCIa+QHhhtpb0l4Md4Hf3BP/iWIrgzA3VLMoSEiBO9EXkm0w+YrZsvacEMyDdzcpNjmDXnFnmQUIvv+TROxIDbnR0GmYKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6MmYwN2Q3ZGY2N2VlNzVmNmI5NGQzNjI2ODhmNjA0NjQ1MzVhMDU0ZDQ5MmRjMDZiODZjMGE1ZjBhZDgwM2Q5NQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKYwphOl9TZGtOdHRDdXN0b2R5LXMyLWM4MTJhNzZkOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDQ4ZTI1ZmFmNjFjMGNkMTRmZGZlOTBiMDE2YjM0NjEwNjUyOGU3ZjQwYmE3NWJmOTMwNjRkYTFiZThiYTQ1OTIKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKDwoNQgtzZGstbG9jay1zMgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkAwYTdlNjM5YmIzZmI5MDdmODhhOTMxMDQ0NTE0Y2U5MjkzZjhiYjA2ZWMxNGQzNmM4M2VhNmU3OGE3ZjdlNzVhCtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQDRoqGlO03efYV50wQRV7yOFySZxiG76jZheDnm6PvANcoSEiCV9BfcWqXZysN/9tHjTKYHXS/rLvQ7OA3Sjv/SBtZzMgoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZipfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY540soetBhBgBCKgomCiQIARIgXcA6oeLGp/OKidOOKJxLNrHxTsY46AQOYjHBKILOWAUQHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
        {
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:CoreState",
          contractId:
            "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
          createdEventBlob:
            "CgMyLjESowkKRQCetxNTmzXcSmoFAuxUPNzhy4thfY6BdB7EEZ8XiU+xaMoSEiAo/J3gnlWfWzQ6UPPbaGPm3e6bmeRuOgG+oDVylt1cQBINd29ybWhvbGUtY29yZRpkCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5+RDBedBhBgBCKgomCiQIARIgOdCHWmG+hXzQSgYt1z71gMLCU6N0Y96nQ78sa7EwPZwQHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
        {
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.Replay:ReplayNode",
          contractId:
            "006c92f4361af98ddbe40a9e345c0e18bdcffde0b7cc365fa62101c7032585a167ca121220ab7e161f65f3d7e8ba4e4aed81b3ff1ac69355e9dc4400e700af1f7d8743c810",
          createdEventBlob:
            "CgMyLjESsAUKRQBskvQ2GvmN2+QKnjRcDhi9z/3gt8w2X6YhAccDJYWhZ8oSEiCrfhYfZfPX6LpOSu2Bs/8axpNV6dxEAOcArx99h0PIEBINd29ybWhvbGUtY29yZRpmCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlItECas4CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKSApGQkRudHQ6MmYwN2Q3ZGY2N2VlNzVmNmI5NGQzNjI2ODhmNjA0NjQ1MzVhMDU0ZDQ5MmRjMDZiODZjMGE1ZjBhZDgwM2Q5NQocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAAoKCghqBgoECgJiACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZjmdbR160GEGAEIqCiYKJAgBEiDZfniltrGIsiup8VTI/meH5Rjut+wk0Jupucbof1vFNhAe",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
        {
          templateId:
            "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "0021b96285701fbf99ea5f2dd66d316d213242bf482b313c198ab316eb9c1a9821ca121220cc7e1894b90452edd320d5b2471672a07fe48fb1a7265473abd9fe3969a11e56",
          createdEventBlob:
            "CgMyLjES8QUKRQAhuWKFcB+/mepfLdZtMW0hMkK/SCsxPBmKsxbrnBqYIcoSEiDMfhiUuQRS7dMg1bJHFnKgf+SPsacmVHOr2f45aaEeVhIDbnR0GmcKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIpsDapgDCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDQ4ZTI1ZmFmNjFjMGNkMTRmZGZlOTBiMDE2YjM0NjEwNjUyOGU3ZjQwYmE3NWJmOTMwNjRkYTFiZThiYTQ1OTIKEAoOMgwxLjUwMDAwMDAwMDAKTQpLWkkKR0pFAOjsXZ6Lg87e60hB3KUJSqFd6V+AKwJvZ8W5XS3DQr/5yhISIEjye+Tv7t7c+zt6ApksSgOn1UwprC0Q2LK3FX2WO1USKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmOdCsWXzQYQYAQioKJgokCAESIHQOuqH/bTMzh6CSV1tu0oWCYX9E6GRAwO/bRXffVZ0JEB4=",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
          contractId:
            "00e8ec5d9e8b83cedeeb4841dca5094aa15de95f802b026f67c5b95d2dc342bff9ca12122048f27be4efeededcfb3b7a02992c4a03a7d54c29ac2d10d8b2b7157d963b5512",
          createdEventBlob:
            "CgMyLjESuAUKRQDo7F2ei4PO3utIQdylCUqhXelfgCsCb2fFuV0tw0K/+coSEiBI8nvk7+7e3Ps7egKZLEoDp9VMKawtENiytxV9ljtVEhINdG9rZW4tY2lwMDA1NhpeCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIEQ29pbhoEQ29pbiKAAmr9AQqDAQqAAWp+CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoPCg1CC3Nkay1sb2NrLXMyCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKEAoOMgwxLjUwMDAwMDAwMDAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmOdCsWXzQYQYAQioKJgokCAESIKAeGVJK/jhcqxXZ9brnuiYptsG9e789wNx1JGMhortpEB4=",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
          createdEventBlob:
            "CgMyLjES0wMKRQDRoqGlO03efYV50wQRV7yOFySZxiG76jZheDnm6PvANcoSEiCV9BfcWqXZysN/9tHjTKYHXS/rLvQ7OA3Sjv/SBtZzMhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5dtjredBhBgBCKgomCiQIARIgv48LsvlBfvOHYIRHb+lml1L118TwOhC/KLZLKhXJG04QHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "005f993716ffc019e91030432114ed8ffd7e303bf1e8b030566979400e15ad2488ca1212200cb612065e209b7d414650fec2c8e7942c50113388341c611a1363572b919fff",
          createdEventBlob:
            "CgMyLjESsQUKRQBfmTcW/8AZ6RAwQyEU7Y/9fjA78eiwMFZpeUAOFa0kiMoSEiAMthIGXiCbfUFGUP7CyOeULFARM4g0HGEaE2NXK5Gf/xINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIugBauUBCl0KWzpZU2RrVXNlci1zMi0wNWU4YjEwNzo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKDwoNQgtzZGstbG9jay1zMipZU2RrVXNlci1zMi0wNWU4YjEwNzo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5hg9LetBhBgBCKgomCiQIARIgpK158JPLbo34PKwyp6RfgrtfWoyoqbEHqSNcMkUnkHgQHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
      ],
      synchronizerId:
        "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
      packageIdSelectionPreference: [
        "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430",
      ],
    },
    flowUrl:
      "/v1/flows/release?manager=48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592&digest=4781ab6836fdaee07ebd4f61d5bf986641d7fbf6d9166f5fbaef79f64dd25d07&recipient=SdkUser-s2-05e8b107%3A%3A122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
    flow: {
      flow: "release",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00d25f0dd0078cf10886be407861b696f497831de077f704ffe2588ae0cc0dd52cca1212204ef445e49b4c3e62b66cbda7043320ddcdca4d8e60d79c59e641422fbfe4d13b",
          createdEventBlob:
            "CgMyLjES0wwKRQDSXw3QB4zxCIa+QHhhtpb0l4Md4Hf3BP/iWIrgzA3VLMoSEiBO9EXkm0w+YrZsvacEMyDdzcpNjmDXnFnmQUIvv+TROxIDbnR0GmYKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6MmYwN2Q3ZGY2N2VlNzVmNmI5NGQzNjI2ODhmNjA0NjQ1MzVhMDU0ZDQ5MmRjMDZiODZjMGE1ZjBhZDgwM2Q5NQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKYwphOl9TZGtOdHRDdXN0b2R5LXMyLWM4MTJhNzZkOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDQ4ZTI1ZmFmNjFjMGNkMTRmZGZlOTBiMDE2YjM0NjEwNjUyOGU3ZjQwYmE3NWJmOTMwNjRkYTFiZThiYTQ1OTIKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKDwoNQgtzZGstbG9jay1zMgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkAwYTdlNjM5YmIzZmI5MDdmODhhOTMxMDQ0NTE0Y2U5MjkzZjhiYjA2ZWMxNGQzNmM4M2VhNmU3OGE3ZjdlNzVhCtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQDRoqGlO03efYV50wQRV7yOFySZxiG76jZheDnm6PvANcoSEiCV9BfcWqXZysN/9tHjTKYHXS/rLvQ7OA3Sjv/SBtZzMgoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZipfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY540soetBhBgBCKgomCiQIARIgXcA6oeLGp/OKidOOKJxLNrHxTsY46AQOYjHBKILOWAUQHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            namespace:
              "ntt:2f07d7df67ee75f6b94d362688f60464535a054d492dc06b86c0a5f0ad803d95",
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            nttCustody:
              "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            reserveCustodian:
              "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            chainId: "75",
            managerId: "1",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592",
            },
            transceiverEmitterId: "1",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              id: "sdk-lock-s2",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "0a7e639bb3fb907f88a931044514ce9293f8bb06ec14d36c83ea6e78a7f7e75a",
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
                "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
            },
            paused: false,
            configEpoch: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:CoreState",
          contractId:
            "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
          createdEventBlob:
            "CgMyLjESowkKRQCetxNTmzXcSmoFAuxUPNzhy4thfY6BdB7EEZ8XiU+xaMoSEiAo/J3gnlWfWzQ6UPPbaGPm3e6bmeRuOgG+oDVylt1cQBINd29ybWhvbGUtY29yZRpkCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5+RDBedBhBgBCKgomCiQIARIgOdCHWmG+hXzQSgYt1z71gMLCU6N0Y96nQ78sa7EwPZwQHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
                "SdkFeeInstrumentAdmin-s2-4f1df03a::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s2-9b3970be::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "covering ReplayNode",
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.Replay:ReplayNode",
          contractId:
            "006c92f4361af98ddbe40a9e345c0e18bdcffde0b7cc365fa62101c7032585a167ca121220ab7e161f65f3d7e8ba4e4aed81b3ff1ac69355e9dc4400e700af1f7d8743c810",
          createdEventBlob:
            "CgMyLjESsAUKRQBskvQ2GvmN2+QKnjRcDhi9z/3gt8w2X6YhAccDJYWhZ8oSEiCrfhYfZfPX6LpOSu2Bs/8axpNV6dxEAOcArx99h0PIEBINd29ybWhvbGUtY29yZRpmCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlItECas4CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKSApGQkRudHQ6MmYwN2Q3ZGY2N2VlNzVmNmI5NGQzNjI2ODhmNjA0NjQ1MzVhMDU0ZDQ5MmRjMDZiODZjMGE1ZjBhZDgwM2Q5NQocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAAoKCghqBgoECgJiACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZjmdbR160GEGAEIqCiYKJAgBEiDZfniltrGIsiup8VTI/meH5Rjut+wk0Jupucbof1vFNhAe",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            consumer:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            namespace:
              "ntt:2f07d7df67ee75f6b94d362688f60464535a054d492dc06b86c0a5f0ad803d95",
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
            "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "0021b96285701fbf99ea5f2dd66d316d213242bf482b313c198ab316eb9c1a9821ca121220cc7e1894b90452edd320d5b2471672a07fe48fb1a7265473abd9fe3969a11e56",
          createdEventBlob:
            "CgMyLjES8QUKRQAhuWKFcB+/mepfLdZtMW0hMkK/SCsxPBmKsxbrnBqYIcoSEiDMfhiUuQRS7dMg1bJHFnKgf+SPsacmVHOr2f45aaEeVhIDbnR0GmcKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIpsDapgDCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDQ4ZTI1ZmFmNjFjMGNkMTRmZGZlOTBiMDE2YjM0NjEwNjUyOGU3ZjQwYmE3NWJmOTMwNjRkYTFiZThiYTQ1OTIKEAoOMgwxLjUwMDAwMDAwMDAKTQpLWkkKR0pFAOjsXZ6Lg87e60hB3KUJSqFd6V+AKwJvZ8W5XS3DQr/5yhISIEjye+Tv7t7c+zt6ApksSgOn1UwprC0Q2LK3FX2WO1USKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmOdCsWXzQYQYAQioKJgokCAESIHQOuqH/bTMzh6CSV1tu0oWCYX9E6GRAwO/bRXffVZ0JEB4=",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592",
            },
            balance: "1.5000000000",
            custodyHoldingCids: [
              "00e8ec5d9e8b83cedeeb4841dca5094aa15de95f802b026f67c5b95d2dc342bff9ca12122048f27be4efeededcfb3b7a02992c4a03a7d54c29ac2d10d8b2b7157d963b5512",
            ],
          },
        },
        {
          role: "tracked custody Holding 0",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
          contractId:
            "00e8ec5d9e8b83cedeeb4841dca5094aa15de95f802b026f67c5b95d2dc342bff9ca12122048f27be4efeededcfb3b7a02992c4a03a7d54c29ac2d10d8b2b7157d963b5512",
          createdEventBlob:
            "CgMyLjESuAUKRQDo7F2ei4PO3utIQdylCUqhXelfgCsCb2fFuV0tw0K/+coSEiBI8nvk7+7e3Ps7egKZLEoDp9VMKawtENiytxV9ljtVEhINdG9rZW4tY2lwMDA1NhpeCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIEQ29pbhoEQ29pbiKAAmr9AQqDAQqAAWp+CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoPCg1CC3Nkay1sb2NrLXMyCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKEAoOMgwxLjUwMDAwMDAwMDAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmOdCsWXzQYQYAQioKJgokCAESIKAeGVJK/jhcqxXZ9brnuiYptsG9e789wNx1JGMhortpEB4=",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              id: "sdk-lock-s2",
            },
            owner:
              "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            amount: "1.5000000000",
          },
        },
        {
          role: "committed TransferFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
          createdEventBlob:
            "CgMyLjES0wMKRQDRoqGlO03efYV50wQRV7yOFySZxiG76jZheDnm6PvANcoSEiCV9BfcWqXZysN/9tHjTKYHXS/rLvQ7OA3Sjv/SBtZzMhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5dtjredBhBgBCKgomCiQIARIgv48LsvlBfvOHYIRHb+lml1L118TwOhC/KLZLKhXJG04QHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          },
        },
        {
          role: "recipient TransferPreapproval",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "005f993716ffc019e91030432114ed8ffd7e303bf1e8b030566979400e15ad2488ca1212200cb612065e209b7d414650fec2c8e7942c50113388341c611a1363572b919fff",
          createdEventBlob:
            "CgMyLjESsQUKRQBfmTcW/8AZ6RAwQyEU7Y/9fjA78eiwMFZpeUAOFa0kiMoSEiAMthIGXiCbfUFGUP7CyOeULFARM4g0HGEaE2NXK5Gf/xINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIugBauUBCl0KWzpZU2RrVXNlci1zMi0wNWU4YjEwNzo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKDwoNQgtzZGstbG9jay1zMipZU2RrVXNlci1zMi0wNWU4YjEwNzo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5hg9LetBhBgBCKgomCiQIARIgpK158JPLbo34PKwyp6RfgrtfWoyoqbEHqSNcMkUnkHgQHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            owner:
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              id: "sdk-lock-s2",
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
            "25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd",
          contractId:
            "00ad1df3246545bb6156e4e5f189a8f72fd26f75960881634263c2dceb82d05467ca1212207da3360a677a6f75bbb572769eb8a9927e22fc8ec4954ec3415c1d9420ec74bf",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
          },
          reserveCustodian:
            "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
            "48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592",
          contractId:
            "00d25f0dd0078cf10886be407861b696f497831de077f704ffe2588ae0cc0dd52cca1212204ef445e49b4c3e62b66cbda7043320ddcdca4d8e60d79c59e641422fbfe4d13b",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "sdk-lock-s2",
          },
          reserveCustodian:
            "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
            "f94f29dfb96906a149d3594576f1b1db5b05e82d6c511d3bf441278a0ce832c5",
          contractId:
            "00e3b6342857201458a664a2c402ce904e1bd00935afc98cd60d82d9e61cd74e61ca1212208a329c126db67ba36605ae8affeae9c97f1c7590a61c9c3ed0a15d75c7837f6f",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "sdk-owned-s2",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
              offset: 208,
              nodeId: 6,
              contractId:
                "00072f46b471a9b72db546027a33efe3d17352f21b407b225e416f94612646e38fca1212205b40a5ce06a055c77584c2ad6adc0aa0c7db819cb50e60b3995875162b00b9dc",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                  id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
                },
                owner:
                  "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
                      "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                      id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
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
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              signatories: [
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              observers: [],
              createdAt: "2026-12-04T15:25:27.180020Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI2AESBJ4Cl1U=",
      },
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 211,
              nodeId: 7,
              contractId:
                "00e7906a28cbc2f9e6c25588db0f4951464d993b0d825d08ebf28d7734efcd01d0ca12122047de21ed60c62249a7739b993071bf8b5780705e55d425744669b60d8a9a1a5c",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                  id: "sdk-lock-s2",
                },
                owner:
                  "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
                      "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                      id: "sdk-lock-s2",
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
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              signatories: [
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              observers: [],
              createdAt: "2026-12-04T15:25:27.607504Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI4AESBJ4Cl1U=",
      },
    ],
    transaction: {
      updateId:
        "1220381b2d903448fafd9beaa935e3fc77bdb5b7572905dbfa3a09632d7f1f767fa1",
      commandId:
        "ntt-private-redeem-4781ab6836fdaee07ebd4f61d5bf986641d7fbf6d9166f5fbaef79f64dd25d07",
      workflowId: "",
      effectiveAt: "2026-12-04T15:25:33.596282Z",
      events: [
        {
          ExercisedEvent: {
            offset: 214,
            nodeId: 0,
            contractId:
              "00d25f0dd0078cf10886be407861b696f497831de077f704ffe2588ae0cc0dd52cca1212204ef445e49b4c3e62b66cbda7043320ddcdca4d8e60d79c59e641422fbfe4d13b",
            templateId:
              "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Release",
            choiceArgument: {
              executor:
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              coreStateCid:
                "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
              replayNodeCid:
                "006c92f4361af98ddbe40a9e345c0e18bdcffde0b7cc365fa62101c7032585a167ca121220ab7e161f65f3d7e8ba4e4aed81b3ff1ac69355e9dc4400e700af1f7d8743c810",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "01000000000100304dda7b2b8156099e6994aff81a672f379fe333a9fbc7a09bcac3d8f234be800f4c91139c19deeda943de7892b328977541e452ce0ad9bb5fd94b9ac44c2df5016b12db68000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661d07c601bc4c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba45920091000000000000000000000000000000000000000000000000000661d07c601bc400000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd2c4d4c6a363dd4722e180fe779cc4a17cc49beb0575d3c15b152d477574e7371004b0000",
              },
              recipient:
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ledgerCid:
                "0021b96285701fbf99ea5f2dd66d316d213242bf482b313c198ab316eb9c1a9821ca121220cc7e1894b90452edd320d5b2471672a07fe48fb1a7265473abd9fe3969a11e56",
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "005f993716ffc019e91030432114ed8ffd7e303bf1e8b030566979400e15ad2488ca1212200cb612065e209b7d414650fec2c8e7942c50113388341c611a1363572b919fff",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            lastDescendantNodeId: 17,
            exerciseResult: {
              _1: "003ac8e93206c49dbe06368fd219dad993c26cb787d7fb0a18fb0e9015d456050eca121220a0d8e4d01d4d60b3cb03ed64e837c3405b5de371ddec6835fac71fdf54d54c18",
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
                    "2c4d4c6a363dd4722e180fe779cc4a17cc49beb0575d3c15b152d477574e7371",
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
            offset: 214,
            nodeId: 2,
            contractId:
              "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
            templateId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            },
            actingParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            lastDescendantNodeId: 2,
            exerciseResult:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 214,
            nodeId: 3,
            contractId:
              "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
            templateId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "VerifyAndConsumeVAA",
            choiceArgument: {
              encodedVAA: {
                tag: "EncodedVaa",
                value:
                  "01000000000100304dda7b2b8156099e6994aff81a672f379fe333a9fbc7a09bcac3d8f234be800f4c91139c19deeda943de7892b328977541e452ce0ad9bb5fd94b9ac44c2df5016b12db68000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661d07c601bc4c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba45920091000000000000000000000000000000000000000000000000000661d07c601bc400000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd2c4d4c6a363dd4722e180fe779cc4a17cc49beb0575d3c15b152d477574e7371004b0000",
              },
              consumer:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              namespace:
                "ntt:2f07d7df67ee75f6b94d362688f60464535a054d492dc06b86c0a5f0ad803d95",
              replayNodeCid:
                "006c92f4361af98ddbe40a9e345c0e18bdcffde0b7cc365fa62101c7032585a167ca121220ab7e161f65f3d7e8ba4e4aed81b3ff1ac69355e9dc4400e700af1f7d8743c810",
            },
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
                        "304dda7b2b8156099e6994aff81a672f379fe333a9fbc7a09bcac3d8f234be80",
                    },
                    s: {
                      tag: "EcdsaSignatureS",
                      value:
                        "0f4c91139c19deeda943de7892b328977541e452ce0ad9bb5fd94b9ac44c2df5",
                    },
                    v: "1",
                  },
                ],
                timestamp: "1796397928",
                nonce: "0",
                emitterChain: "2",
                emitterAddress: {
                  tag: "EmitterAddress",
                  value:
                    "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                },
                sequence: {
                  tag: "VaaSequence",
                  value: "000661d07c601bc4",
                },
                consistencyLevel: "200",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba45920091000000000000000000000000000000000000000000000000000661d07c601bc400000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd2c4d4c6a363dd4722e180fe779cc4a17cc49beb0575d3c15b152d477574e7371004b0000",
                },
                body: {
                  tag: "HexBytes",
                  value:
                    "6b12db68000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661d07c601bc4c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba45920091000000000000000000000000000000000000000000000000000661d07c601bc400000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd2c4d4c6a363dd4722e180fe779cc4a17cc49beb0575d3c15b152d477574e7371004b0000",
                },
                hash: {
                  tag: "VaaDigest",
                  value:
                    "4781ab6836fdaee07ebd4f61d5bf986641d7fbf6d9166f5fbaef79f64dd25d07",
                },
              },
              _2: "00e407f4c235736a51a4ab3e3f1a6c127025798208b982f2d171f1e615e0d7f289ca121220aca73cb528eb3632a1363e9472da65590d33075602445cc36216e073f18df017",
            },
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 214,
            nodeId: 5,
            contractId:
              "006c92f4361af98ddbe40a9e345c0e18bdcffde0b7cc365fa62101c7032585a167ca121220ab7e161f65f3d7e8ba4e4aed81b3ff1ac69355e9dc4400e700af1f7d8743c810",
            templateId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.Replay:ReplayNode",
            interfaceId: null,
            choice: "ConsumeDigest",
            choiceArgument: {
              digest: {
                tag: "VaaDigest",
                value:
                  "4781ab6836fdaee07ebd4f61d5bf986641d7fbf6d9166f5fbaef79f64dd25d07",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            lastDescendantNodeId: 6,
            exerciseResult:
              "00e407f4c235736a51a4ab3e3f1a6c127025798208b982f2d171f1e615e0d7f289ca121220aca73cb528eb3632a1363e9472da65590d33075602445cc36216e073f18df017",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 214,
            nodeId: 6,
            contractId:
              "00e407f4c235736a51a4ab3e3f1a6c127025798208b982f2d171f1e615e0d7f289ca121220aca73cb528eb3632a1363e9472da65590d33075602445cc36216e073f18df017",
            templateId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.Replay:ReplayNode",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              consumer:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              namespace:
                "ntt:2f07d7df67ee75f6b94d362688f60464535a054d492dc06b86c0a5f0ad803d95",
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
                        "4781ab6836fdaee07ebd4f61d5bf986641d7fbf6d9166f5fbaef79f64dd25d07",
                    },
                    {},
                  ],
                ],
              },
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            observers: [],
            createdAt: "2026-12-04T15:25:33.596282Z",
            packageName: "wormhole-core",
            representativePackageId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 214,
            nodeId: 9,
            contractId:
              "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "55ba4deb0ad4662c4168b39859738a0e91388d252286480c7331b3f71a517281:Splice.Api.Token.TransferInstructionV1:TransferFactory",
            choice: "TransferFactory_Transfer",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              transfer: {
                sender:
                  "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                receiver:
                  "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                amount: "0.5000000000",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                  id: "sdk-lock-s2",
                },
                requestedAt: "2026-12-04T15:25:33.596282Z",
                executeBefore: "2026-12-05T15:25:33.596282Z",
                inputHoldingCids: [
                  "00e8ec5d9e8b83cedeeb4841dca5094aa15de95f802b026f67c5b95d2dc342bff9ca12122048f27be4efeededcfb3b7a02992c4a03a7d54c29ac2d10d8b2b7157d963b5512",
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
                        "005f993716ffc019e91030432114ed8ffd7e303bf1e8b030566979400e15ad2488ca1212200cb612065e209b7d414650fec2c8e7942c50113388341c611a1363572b919fff",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            lastDescendantNodeId: 14,
            exerciseResult: {
              output: {
                tag: "TransferInstructionResult_Completed",
                value: {
                  receiverHoldingCids: [
                    "00259a328f3df2314c39221c0f2353172650d4629c4abc3b04d944e42925d24da1ca1212203dd2bbebab145101e1288e30d209644e29dae20dff4937c53b402b50bb88be04",
                  ],
                },
              },
              senderChangeCids: [
                "00d1887144e77d24f0e3cf3c0752d3f5ba6d5a50efeeb4685448964a37b905f1b1ca121220167435fc16f8bc68fa3c49702ea1d7ff04b6ed5125c74a4625a6da6a3bc838b1",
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
            offset: 214,
            nodeId: 11,
            contractId:
              "00e8ec5d9e8b83cedeeb4841dca5094aa15de95f802b026f67c5b95d2dc342bff9ca12122048f27be4efeededcfb3b7a02992c4a03a7d54c29ac2d10d8b2b7157d963b5512",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            interfaceId:
              "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
            choice: "Archive",
            choiceArgument: {},
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
            offset: 214,
            nodeId: 12,
            contractId:
              "00d1887144e77d24f0e3cf3c0752d3f5ba6d5a50efeeb4685448964a37b905f1b1ca121220167435fc16f8bc68fa3c49702ea1d7ff04b6ed5125c74a4625a6da6a3bc838b1",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                id: "sdk-lock-s2",
              },
              owner:
                "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              amount: "1.0000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            observers: [],
            createdAt: "2026-12-04T15:25:33.596282Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 214,
            nodeId: 13,
            contractId:
              "005f993716ffc019e91030432114ed8ffd7e303bf1e8b030566979400e15ad2488ca1212200cb612065e209b7d414650fec2c8e7942c50113388341c611a1363572b919fff",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
            interfaceId: null,
            choice: "TransferPreapproval_Receive",
            choiceArgument: {
              receiver:
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              amount: "0.5000000000",
              expectedInstrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                id: "sdk-lock-s2",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            lastDescendantNodeId: 14,
            exerciseResult:
              "00259a328f3df2314c39221c0f2353172650d4629c4abc3b04d944e42925d24da1ca1212203dd2bbebab145101e1288e30d209644e29dae20dff4937c53b402b50bb88be04",
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 214,
            nodeId: 14,
            contractId:
              "00259a328f3df2314c39221c0f2353172650d4629c4abc3b04d944e42925d24da1ca1212203dd2bbebab145101e1288e30d209644e29dae20dff4937c53b402b50bb88be04",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                id: "sdk-lock-s2",
              },
              owner:
                "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              amount: "0.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            observers: [],
            createdAt: "2026-12-04T15:25:33.596282Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
        {
          ExercisedEvent: {
            offset: 214,
            nodeId: 16,
            contractId:
              "0021b96285701fbf99ea5f2dd66d316d213242bf482b313c198ab316eb9c1a9821ca121220cc7e1894b90452edd320d5b2471672a07fe48fb1a7265473abd9fe3969a11e56",
            templateId:
              "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Ledger:LockedLedger",
            interfaceId: null,
            choice: "Debit",
            choiceArgument: {
              amount: "0.5000000000",
              newCustodyHoldingCids: [
                "00d1887144e77d24f0e3cf3c0752d3f5ba6d5a50efeeb4685448964a37b905f1b1ca121220167435fc16f8bc68fa3c49702ea1d7ff04b6ed5125c74a4625a6da6a3bc838b1",
              ],
            },
            actingParties: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            lastDescendantNodeId: 17,
            exerciseResult:
              "003ac8e93206c49dbe06368fd219dad993c26cb787d7fb0a18fb0e9015d456050eca121220a0d8e4d01d4d60b3cb03ed64e837c3405b5de371ddec6835fac71fdf54d54c18",
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 214,
            nodeId: 17,
            contractId:
              "003ac8e93206c49dbe06368fd219dad993c26cb787d7fb0a18fb0e9015d456050eca121220a0d8e4d01d4d60b3cb03ed64e837c3405b5de371ddec6835fac71fdf54d54c18",
            templateId:
              "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Ledger:LockedLedger",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              admin:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592",
              },
              balance: "1.0000000000",
              custodyHoldingCids: [
                "00d1887144e77d24f0e3cf3c0752d3f5ba6d5a50efeeb4685448964a37b905f1b1ca121220167435fc16f8bc68fa3c49702ea1d7ff04b6ed5125c74a4625a6da6a3bc838b1",
              ],
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            signatories: [
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            ],
            observers: [],
            createdAt: "2026-12-04T15:25:33.596282Z",
            packageName: "ntt",
            representativePackageId:
              "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430",
            acsDelta: false,
          },
        },
      ],
      offset: 214,
      synchronizerId:
        "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
      traceContext: {
        traceparent: "00-97bc083f7b8e82eee552d09b6f5bcff4-a889968d084a4cc8-03",
        tracestate: null,
      },
      recordTime: "2026-12-04T15:25:33.619902Z",
      externalTransactionHash: null,
      paidTrafficCost: 0,
      transactionHash: null,
    },
    vaa: "01000000000100304dda7b2b8156099e6994aff81a672f379fe333a9fbc7a09bcac3d8f234be800f4c91139c19deeda943de7892b328977541e452ce0ad9bb5fd94b9ac44c2df5016b12db68000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661d07c601bc4c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba45920091000000000000000000000000000000000000000000000000000661d07c601bc400000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd2c4d4c6a363dd4722e180fe779cc4a17cc49beb0575d3c15b152d477574e7371004b0000",
  },
  releaseMissingPreapproval: {
    flow: "release",
    disclosures: [
      {
        role: "NttManager",
        templateId:
          "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
        contractId:
          "00d25f0dd0078cf10886be407861b696f497831de077f704ffe2588ae0cc0dd52cca1212204ef445e49b4c3e62b66cbda7043320ddcdca4d8e60d79c59e641422fbfe4d13b",
        createdEventBlob:
          "CgMyLjES0wwKRQDSXw3QB4zxCIa+QHhhtpb0l4Md4Hf3BP/iWIrgzA3VLMoSEiBO9EXkm0w+YrZsvacEMyDdzcpNjmDXnFnmQUIvv+TROxIDbnR0GmYKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6MmYwN2Q3ZGY2N2VlNzVmNmI5NGQzNjI2ODhmNjA0NjQ1MzVhMDU0ZDQ5MmRjMDZiODZjMGE1ZjBhZDgwM2Q5NQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKYwphOl9TZGtOdHRDdXN0b2R5LXMyLWM4MTJhNzZkOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDQ4ZTI1ZmFmNjFjMGNkMTRmZGZlOTBiMDE2YjM0NjEwNjUyOGU3ZjQwYmE3NWJmOTMwNjRkYTFiZThiYTQ1OTIKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKDwoNQgtzZGstbG9jay1zMgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkAwYTdlNjM5YmIzZmI5MDdmODhhOTMxMDQ0NTE0Y2U5MjkzZjhiYjA2ZWMxNGQzNmM4M2VhNmU3OGE3ZjdlNzVhCtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQDRoqGlO03efYV50wQRV7yOFySZxiG76jZheDnm6PvANcoSEiCV9BfcWqXZysN/9tHjTKYHXS/rLvQ7OA3Sjv/SBtZzMgoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZipfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY540soetBhBgBCKgomCiQIARIgXcA6oeLGp/OKidOOKJxLNrHxTsY46AQOYjHBKILOWAUQHg==",
        synchronizerId:
          "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        createArgument: {
          namespace:
            "ntt:2f07d7df67ee75f6b94d362688f60464535a054d492dc06b86c0a5f0ad803d95",
          admin:
            "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          guardianGovernance:
            "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          nttCustody:
            "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          reserveCustodian:
            "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          chainId: "75",
          managerId: "1",
          managerAddress: {
            tag: "NttManagerAddress",
            value:
              "48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592",
          },
          transceiverEmitterId: "1",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "sdk-lock-s2",
          },
          tokenConfig: "LockUnlock",
          tokenDecimals: "10",
          tokenAddress: {
            tag: "UniversalAddress",
            value:
              "0a7e639bb3fb907f88a931044514ce9293f8bb06ec14d36c83ea6e78a7f7e75a",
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
              "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
          },
          paused: false,
          configEpoch: "2",
        },
      },
      {
        role: "CoreState",
        templateId:
          "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:CoreState",
        contractId:
          "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
        createdEventBlob:
          "CgMyLjESowkKRQCetxNTmzXcSmoFAuxUPNzhy4thfY6BdB7EEZ8XiU+xaMoSEiAo/J3gnlWfWzQ6UPPbaGPm3e6bmeRuOgG+oDVylt1cQBINd29ybWhvbGUtY29yZRpkCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5+RDBedBhBgBCKgomCiQIARIgOdCHWmG+hXzQSgYt1z71gMLCU6N0Y96nQ78sa7EwPZwQHg==",
        synchronizerId:
          "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        createArgument: {
          guardianGovernance:
            "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
              "SdkFeeInstrumentAdmin-s2-4f1df03a::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "UNUSED",
          },
          feeRecipient:
            "SdkFeeCustody-s2-9b3970be::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          genesisGuardianSetIndex: "0",
        },
      },
      {
        role: "covering ReplayNode",
        templateId:
          "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.Replay:ReplayNode",
        contractId:
          "00e407f4c235736a51a4ab3e3f1a6c127025798208b982f2d171f1e615e0d7f289ca121220aca73cb528eb3632a1363e9472da65590d33075602445cc36216e073f18df017",
        createdEventBlob:
          "CgMyLjESkgYKRQDkB/TCNXNqUaSrPj8abBJwJXmCCLmC8tFx8eYV4NfyicoSEiCspzy1KOs2MqE2PpRy2mVZDTMHVgJEXMNiFuBz8Y3wFxINd29ybWhvbGUtY29yZRpmCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlIrMDarADCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKSApGQkRudHQ6MmYwN2Q3ZGY2N2VlNzVmNmI5NGQzNjI2ODhmNjA0NjQ1MzVhMDU0ZDQ5MmRjMDZiODZjMGE1ZjBhZDgwM2Q5NQocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAApsCmpqaApmCmRiYgpgClpyWAoSRGlnZXN0TmliYmxlU3VmZml4EkJCQDQ3ODFhYjY4MzZmZGFlZTA3ZWJkNGY2MWQ1YmY5ODY2NDFkN2ZiZjZkOTE2NmY1ZmJhZWY3OWY2NGRkMjVkMDcSAgoAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmOXoOtXzQYQYAQioKJgokCAESIDVVU3PigkN+0qEI7HWb0WeBrsVp5N833DCndrQBHXGeEB4=",
        synchronizerId:
          "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        createArgument: {
          consumer:
            "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          guardianGovernance:
            "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          namespace:
            "ntt:2f07d7df67ee75f6b94d362688f60464535a054d492dc06b86c0a5f0ad803d95",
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
                    "4781ab6836fdaee07ebd4f61d5bf986641d7fbf6d9166f5fbaef79f64dd25d07",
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
          "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Ledger:LockedLedger",
        contractId:
          "003ac8e93206c49dbe06368fd219dad993c26cb787d7fb0a18fb0e9015d456050eca121220a0d8e4d01d4d60b3cb03ed64e837c3405b5de371ddec6835fac71fdf54d54c18",
        createdEventBlob:
          "CgMyLjES8QUKRQA6yOkyBsSdvgY2j9IZ2tmTwmy3h9f7Chj7DpAV1FYFDsoSEiCg2OTQHU1gs8sD7WToN8NAW13jcd3saDX6xx/fVNVMGBIDbnR0GmcKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIpsDapgDCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDQ4ZTI1ZmFmNjFjMGNkMTRmZGZlOTBiMDE2YjM0NjEwNjUyOGU3ZjQwYmE3NWJmOTMwNjRkYTFiZThiYTQ1OTIKEAoOMgwxLjAwMDAwMDAwMDAKTQpLWkkKR0pFANGIcUTnfSTw4888B1LT9bptWlDv7rRoVEiWSje5BfGxyhISIBZ0NfwW+Lxo+jxJcC6h1/8Etu1RJcdKRiWm2mo7yDixKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmOXoOtXzQYQYAQioKJgokCAESILLQxGwX77iZsjFyU7nmeS40PUwlLzguA7NrrUay36C0EB4=",
        synchronizerId:
          "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        createArgument: {
          guardianGovernance:
            "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          admin:
            "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          managerAddress: {
            tag: "NttManagerAddress",
            value:
              "48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592",
          },
          balance: "1.0000000000",
          custodyHoldingCids: [
            "00d1887144e77d24f0e3cf3c0752d3f5ba6d5a50efeeb4685448964a37b905f1b1ca121220167435fc16f8bc68fa3c49702ea1d7ff04b6ed5125c74a4625a6da6a3bc838b1",
          ],
        },
      },
      {
        role: "tracked custody Holding 0",
        templateId:
          "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
        contractId:
          "00d1887144e77d24f0e3cf3c0752d3f5ba6d5a50efeeb4685448964a37b905f1b1ca121220167435fc16f8bc68fa3c49702ea1d7ff04b6ed5125c74a4625a6da6a3bc838b1",
        createdEventBlob:
          "CgMyLjESuAUKRQDRiHFE530k8OPPPAdS0/W6bVpQ7+60aFRIlko3uQXxscoSEiAWdDX8Fvi8aPo8SXAuodf/BLbtUSXHSkYlptpqO8g4sRINdG9rZW4tY2lwMDA1NhpeCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIEQ29pbhoEQ29pbiKAAmr9AQqDAQqAAWp+CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoPCg1CC3Nkay1sb2NrLXMyCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKEAoOMgwxLjAwMDAwMDAwMDAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmOXoOtXzQYQYAQioKJgokCAESIDZErETWH3LNRNOE5vD9ceDZcznIg0Bro8S0EvhSKXRVEB4=",
        synchronizerId:
          "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        createArgument: {
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "sdk-lock-s2",
          },
          owner:
            "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          amount: "1.0000000000",
        },
      },
      {
        role: "committed TransferFactory",
        templateId:
          "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
        contractId:
          "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
        createdEventBlob:
          "CgMyLjES0wMKRQDRoqGlO03efYV50wQRV7yOFySZxiG76jZheDnm6PvANcoSEiCV9BfcWqXZysN/9tHjTKYHXS/rLvQ7OA3Sjv/SBtZzMhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5dtjredBhBgBCKgomCiQIARIgv48LsvlBfvOHYIRHb+lml1L118TwOhC/KLZLKhXJG04QHg==",
        synchronizerId:
          "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        createArgument: {
          admin:
            "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
      "disclosure-service: no DepositPreapproval found for recipient SdkOther-s2-2d0cd0f1::122036df15... and this deployment's instrument",
    requestId: "66d88df6eb1946b2194216c7e1b99aa6",
  },
  staleRejection: {
    status: 404,
    body: {
      code: "CONTRACT_NOT_FOUND",
      cause:
        "Contract could not be found with id 00e7906a28cbc2f9e6c25588db0f4951464d993b0d825d08ebf28d7734efcd01d0ca12122047de21ed60c62249a7739b993071bf8b5780705e55d425744669b60d8a9a1a5c",
      correlationId: "21eefec0-9cb9-4ab1-a9eb-10ddfb0136ac",
      traceId: "647a11cbbe7d18df3a7a2b36a4d9598b",
      context: {
        participant: "'sandbox'",
        category: "11",
        tid: "647a11cbbe7d18df3a7a2b36a4d9598b",
        definite_answer: "false",
        commands:
          "{readAs: [], deduplicationPeriod: {duration: 'PT168H'}, submittedAt: '2026-12-04T15:25:45.541347Z', submissionId: '21eefec0-9cb9-4ab1-a9eb-10ddfb0136ac', actAs: ['SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f'], commandId: 'ntt-private-send-c09b1ce6770499710dbbc368c851a5b3599c83729cccace9d668ac44f92eea1a', userId: 'ntt-sdk-test', workflowId: }",
      },
      resources: [
        [
          "CONTRACT_ID",
          "00e7906a28cbc2f9e6c25588db0f4951464d993b0d825d08ebf28d7734efcd01d0ca12122047de21ed60c62249a7739b993071bf8b5780705e55d425744669b60d8a9a1a5c",
        ],
      ],
      errorCategory: 11,
      grpcCodeValue: 5,
      retryInfo: null,
      definiteAnswer: null,
    },
  },
  mintDuplicateError:
    '{"code":"DUPLICATE_COMMAND","cause":"Command submission already exists.","correlationId":null,"traceId":"ed7efb6a33476f26c795058db4a1a71b","context":{"participant":"sandbox","changeId":"ChangeId(ntt-sdk-test,ntt-private-redeem-24a7b798eba5cd64f81fdc8c4dec5909d2e21ba48958ce5af470eeb47012d4e0,Set(SdkUser-s2-05e8b107::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f))","completion_offset":"203","accepted":"true","psid":"synchronizer-1::1220d5f69016...::37-0","category":"10","tid":"ed7efb6a33476f26c795058db4a1a71b","definite_answer":"true","existingSubmissionId":"Some(c21ee0d1-7422-423b-8899-0747d98307d1)"},"resources":[],"errorCategory":10,"grpcCodeValue":6,"retryInfo":null,"definiteAnswer":null}',
  mintReplayError:
    '{"code":"DAML_FAILURE","cause":"Interpretation error: Error: User failure: UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed (error category 9): digest already consumed","correlationId":"3f8136a0-bc9b-4496-bad4-d056d5b36d24","traceId":"db6f2576339d343b69b4917f8d851b29","context":{"participant":"\'sandbox\'","error_id":"UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed","exercise_trace":"    in choice 2b142817:Wormhole.Core.Replay:ReplayNode:ConsumeDigest on contract 005bb0a859 (#4)\\n    in choice 2b142817:Wormhole.Core.State:CoreState:VerifyAndConsumeVAA on contract 009eb71353 (#2)\\n    in choice 561e2eb3:Wormhole.Ntt.Manager:NttManager:Mint on contract 00ad1df324 (#0)\\n    in exercise command 561e2eb3:Wormhole.Ntt.Manager:NttManager:Mint on contract 00ad1df324.\\n","category":"9","tid":"db6f2576339d343b69b4917f8d851b29","definite_answer":"false","commands":"{readAs: [], deduplicationPeriod: {duration: \'PT168H\'}, submittedAt: \'2026-12-04T15:25:27.130860Z\', submissionId: \'3f8136a0-bc9b-4496-bad4-d056d5b36d24\', actAs: [\'SdkOther-s2-2d0cd0f1::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f\'], commandId: \'ntt-private-redeem-24a7b798eba5cd64f81fdc8c4dec5909d2e21ba48958ce5af470eeb47012d4e0\', userId: \'ntt-sdk-test\', workflowId: }"},"resources":[],"errorCategory":9,"grpcCodeValue":9,"retryInfo":null,"definiteAnswer":null}',
  executed: {
    vaa: "010000000001002dd10ead8af8f80bfa4409309201872a002a01d6bda7e6ddacb6910ac02c312f494b25284c548bde473689683f6c3878323bfac80b3c9c3a76e5bff0a6030837016b12db7f000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f000661d07dc74a0dc89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd0091000000000000000000000000000000000000000000000000000661d07dc74a0d00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000005f5e10000000000000000000000000000000000000000000000000000000000000000dd2c4d4c6a363dd4722e180fe779cc4a17cc49beb0575d3c15b152d477574e7371004b0000",
    before: {
      flowUrl:
        "/v1/flows/set-peer?manager=25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd&digest=db919f97d493884594e36e6d81b703cd31215351ae1746687e515f2688280e71",
      flow: {
        flow: "set-peer",
        disclosures: [
          {
            role: "NttManager",
            templateId:
              "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00ad1df3246545bb6156e4e5f189a8f72fd26f75960881634263c2dceb82d05467ca1212207da3360a677a6f75bbb572769eb8a9927e22fc8ec4954ec3415c1d9420ec74bf",
            createdEventBlob:
              "CgMyLjES6g0KRQCtHfMkZUW7YVbk5fGJqPcv0m91lgiBY0JjwtzrgtBUZ8oSEiB9ozYKZ3pvdbu1cnaeuKmSfiL8jsSVTsNBXB2UIOx0vxIDbnR0GmYKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6ZmY5NjU3ZTQzNzlkYWIzYzg2MWFmN2Y4MWM2YTJmMzBhZjUyZTAyOTMwYzk0NDgyODUxMTk0YTk3MTkwOGYzNApiCmA6XlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKYgpgOl5TZGtCdXJuQWRtaW4tczItNDBiNWYwNGI6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMjVmYzkxZjAwOTAwYzlkNTIxYWYwNjEwZDJmYjJkYmNkZDY2ZjU0ZmVjNzA0ZGQwZDFkMzBhYzM2M2ZlNmFmZAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKUQpPQk13b3JtaG9sZS1udHQ6YWNjNDQ0NjhmZmFjNDMxN2VlMzZlOWFlYjQxMjU2ODdlZjkxN2RiOTYxY2YwNjQyYmQ3ZWM1YmZkNTEyNzI1MAoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAMzI4NDNkOTMwZTVlODE3OTJkOGIxZTEyMzE2Zjc1YmU4YjdiMTFlYTE4NDk1ODIxZThmOTA3MWI1NTBiYTlhMwrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUA0aKhpTtN3n2FedMEEVe8jhckmcYhu+o2YXg55uj7wDXKEhIglfQX3Fql2crDf/bR40ymB10v6y70OzgN0o7/0gbWczIKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmOUgfCnrQYQYAQioKJgokCAESICJT/iqEPs5UptRogWlFsLxhqNCqbRIy189iue4D4UOUEB4=",
            synchronizerId:
              "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
            createArgument: {
              namespace:
                "ntt:ff9657e4379dab3c861af7f81c6a2f30af52e02930c94482851194a971908f34",
              admin:
                "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              nttCustody:
                "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              reserveCustodian:
                "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              chainId: "75",
              managerId: "0",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd",
              },
              transceiverEmitterId: "0",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
              },
              tokenConfig: "BurnMint",
              tokenDecimals: "8",
              tokenAddress: {
                tag: "UniversalAddress",
                value:
                  "32843d930e5e81792d8b1e12316f75be8b7b11ea18495821e8f9071b550ba9a3",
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
                  "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
              },
              paused: false,
              configEpoch: "1",
            },
          },
          {
            role: "CoreState",
            templateId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:CoreState",
            contractId:
              "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
            createdEventBlob:
              "CgMyLjESowkKRQCetxNTmzXcSmoFAuxUPNzhy4thfY6BdB7EEZ8XiU+xaMoSEiAo/J3gnlWfWzQ6UPPbaGPm3e6bmeRuOgG+oDVylt1cQBINd29ybWhvbGUtY29yZRpkCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5+RDBedBhBgBCKgomCiQIARIgOdCHWmG+hXzQSgYt1z71gMLCU6N0Y96nQ78sa7EwPZwQHg==",
            synchronizerId:
              "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
                  "SdkFeeInstrumentAdmin-s2-4f1df03a::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                id: "UNUSED",
              },
              feeRecipient:
                "SdkFeeCustody-s2-9b3970be::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              genesisGuardianSetIndex: "0",
            },
          },
          {
            role: "transceiver Emitter",
            templateId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:Emitter",
            contractId:
              "0048a1ac5ea541ed44f9a61179dfaec58136a75abb5452abe328df94cf5c9ed4baca121220c1a084eb6e6da6c74bd5e62fc768f05703a4d0d09b61a2c03802bdb36767a351",
            createdEventBlob:
              "CgMyLjESngUKRQBIoaxepUHtRPmmEXnfrsWBNqdau1RSq+Mo35TPXJ7UusoSEiDBoITrbm2mx0vV5i/HaPBXA6TQ0JthosA4Ar2zZ2ejURINd29ybWhvbGUtY29yZRpiCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMTk1ZmYyYWU4NDhjYWIzZTFkNzQ4Yzk4ZGFiYWI4MDAyOWYxNzM0ZDIwYjczMzBjMDVmZTE2YTliZGE2MGVjNAoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0Zjn0JlN80GEGAEIqCiYKJAgBEiD1fJJhrLibqttRApfEKzf5evp2qViF6r2DzUZS8BLqDxAe",
            synchronizerId:
              "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              owner:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              emitterId: "0",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "195ff2ae848cab3e1d748c98dabab80029f1734d20b7330c05fe16a9bda60ec4",
              },
              sequence: "3",
            },
          },
          {
            role: "covering ReplayNode",
            templateId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.Replay:ReplayNode",
            contractId:
              "005bb0a859744e95365269f589a8f2e675f3cfcd48736ed93663a648659cf05161ca1212204ee2367d466047b57253851de02b095bf0f0f700a1b1f6b04c5f5ea141a2fb9b",
            createdEventBlob:
              "CgMyLjESkgYKRQBbsKhZdE6VNlJp9Ymo8uZ188/NSHNu2TZjpkhlnPBRYcoSEiBO4jZ9RmBHtXJThR3gKwlb8PD3AKGx9rBMX16hQaL7mxINd29ybWhvbGUtY29yZRpmCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlIrMDarADCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKSApGQkRudHQ6ZmY5NjU3ZTQzNzlkYWIzYzg2MWFmN2Y4MWM2YTJmMzBhZjUyZTAyOTMwYzk0NDgyODUxMTk0YTk3MTkwOGYzNAocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAApsCmpqaApmCmRiYgpgClpyWAoSRGlnZXN0TmliYmxlU3VmZml4EkJCQDI0YTdiNzk4ZWJhNWNkNjRmODFmZGM4YzRkZWM1OTA5ZDJlMjFiYTQ4OTU4Y2U1YWY0NzBlZWI0NzAxMmQ0ZTASAgoAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmOX2U93vQYQYAQioKJgokCAESIGdsVBITyeLM9Iuckll1oToIu1tFIgXawagQjZ9D3VphEB4=",
            synchronizerId:
              "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
            createArgument: {
              consumer:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              namespace:
                "ntt:ff9657e4379dab3c861af7f81c6a2f30af52e02930c94482851194a971908f34",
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
                        "24a7b798eba5cd64f81fdc8c4dec5909d2e21ba48958ce5af470eeb47012d4e0",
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
        "/v1/flows/set-peer?manager=25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd&digest=db919f97d493884594e36e6d81b703cd31215351ae1746687e515f2688280e71",
      flow: {
        flow: "set-peer",
        disclosures: [
          {
            role: "NttManager",
            templateId:
              "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00ad1df3246545bb6156e4e5f189a8f72fd26f75960881634263c2dceb82d05467ca1212207da3360a677a6f75bbb572769eb8a9927e22fc8ec4954ec3415c1d9420ec74bf",
            createdEventBlob:
              "CgMyLjES6g0KRQCtHfMkZUW7YVbk5fGJqPcv0m91lgiBY0JjwtzrgtBUZ8oSEiB9ozYKZ3pvdbu1cnaeuKmSfiL8jsSVTsNBXB2UIOx0vxIDbnR0GmYKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6ZmY5NjU3ZTQzNzlkYWIzYzg2MWFmN2Y4MWM2YTJmMzBhZjUyZTAyOTMwYzk0NDgyODUxMTk0YTk3MTkwOGYzNApiCmA6XlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKYgpgOl5TZGtCdXJuQWRtaW4tczItNDBiNWYwNGI6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMjVmYzkxZjAwOTAwYzlkNTIxYWYwNjEwZDJmYjJkYmNkZDY2ZjU0ZmVjNzA0ZGQwZDFkMzBhYzM2M2ZlNmFmZAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKUQpPQk13b3JtaG9sZS1udHQ6YWNjNDQ0NjhmZmFjNDMxN2VlMzZlOWFlYjQxMjU2ODdlZjkxN2RiOTYxY2YwNjQyYmQ3ZWM1YmZkNTEyNzI1MAoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAMzI4NDNkOTMwZTVlODE3OTJkOGIxZTEyMzE2Zjc1YmU4YjdiMTFlYTE4NDk1ODIxZThmOTA3MWI1NTBiYTlhMwrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUA0aKhpTtN3n2FedMEEVe8jhckmcYhu+o2YXg55uj7wDXKEhIglfQX3Fql2crDf/bR40ymB10v6y70OzgN0o7/0gbWczIKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmOUgfCnrQYQYAQioKJgokCAESICJT/iqEPs5UptRogWlFsLxhqNCqbRIy189iue4D4UOUEB4=",
            synchronizerId:
              "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
            createArgument: {
              namespace:
                "ntt:ff9657e4379dab3c861af7f81c6a2f30af52e02930c94482851194a971908f34",
              admin:
                "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              nttCustody:
                "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              reserveCustodian:
                "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              chainId: "75",
              managerId: "0",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd",
              },
              transceiverEmitterId: "0",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
              },
              tokenConfig: "BurnMint",
              tokenDecimals: "8",
              tokenAddress: {
                tag: "UniversalAddress",
                value:
                  "32843d930e5e81792d8b1e12316f75be8b7b11ea18495821e8f9071b550ba9a3",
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
                  "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
              },
              paused: false,
              configEpoch: "1",
            },
          },
          {
            role: "CoreState",
            templateId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:CoreState",
            contractId:
              "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
            createdEventBlob:
              "CgMyLjESowkKRQCetxNTmzXcSmoFAuxUPNzhy4thfY6BdB7EEZ8XiU+xaMoSEiAo/J3gnlWfWzQ6UPPbaGPm3e6bmeRuOgG+oDVylt1cQBINd29ybWhvbGUtY29yZRpkCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5+RDBedBhBgBCKgomCiQIARIgOdCHWmG+hXzQSgYt1z71gMLCU6N0Y96nQ78sa7EwPZwQHg==",
            synchronizerId:
              "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
                  "SdkFeeInstrumentAdmin-s2-4f1df03a::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                id: "UNUSED",
              },
              feeRecipient:
                "SdkFeeCustody-s2-9b3970be::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              genesisGuardianSetIndex: "0",
            },
          },
          {
            role: "transceiver Emitter",
            templateId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:Emitter",
            contractId:
              "0048a1ac5ea541ed44f9a61179dfaec58136a75abb5452abe328df94cf5c9ed4baca121220c1a084eb6e6da6c74bd5e62fc768f05703a4d0d09b61a2c03802bdb36767a351",
            createdEventBlob:
              "CgMyLjESngUKRQBIoaxepUHtRPmmEXnfrsWBNqdau1RSq+Mo35TPXJ7UusoSEiDBoITrbm2mx0vV5i/HaPBXA6TQ0JthosA4Ar2zZ2ejURINd29ybWhvbGUtY29yZRpiCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMTk1ZmYyYWU4NDhjYWIzZTFkNzQ4Yzk4ZGFiYWI4MDAyOWYxNzM0ZDIwYjczMzBjMDVmZTE2YTliZGE2MGVjNAoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0Zjn0JlN80GEGAEIqCiYKJAgBEiD1fJJhrLibqttRApfEKzf5evp2qViF6r2DzUZS8BLqDxAe",
            synchronizerId:
              "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              owner:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              emitterId: "0",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "195ff2ae848cab3e1d748c98dabab80029f1734d20b7330c05fe16a9bda60ec4",
              },
              sequence: "3",
            },
          },
          {
            role: "covering ReplayNode",
            templateId:
              "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.Replay:ReplayNode",
            contractId:
              "00793a2a6e07855199a746c517d3f168cdb5bafe7ea97f22042fbafea2266ef59fca12122077cf30a43d3c460b39b76a22f39901d79acdc95a6e277cc066aa319f0ed2538d",
            createdEventBlob:
              "CgMyLjES+gYKRQB5OipuB4VRmadGxRfT8WjNtbr+fql/IgQvuv6iJm71n8oSEiB3zzCkPTxGCzm3aiLzmQHXms3JWm4nfMBmqjGfDtJTjRINd29ybWhvbGUtY29yZRpmCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlIpsEapgECmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKSApGQkRudHQ6ZmY5NjU3ZTQzNzlkYWIzYzg2MWFmN2Y4MWM2YTJmMzBhZjUyZTAyOTMwYzk0NDgyODUxMTk0YTk3MTkwOGYzNAocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAArTAQrQAWrNAQrKAQrHAWLEAQpgClpyWAoSRGlnZXN0TmliYmxlU3VmZml4EkJCQDI0YTdiNzk4ZWJhNWNkNjRmODFmZGM4YzRkZWM1OTA5ZDJlMjFiYTQ4OTU4Y2U1YWY0NzBlZWI0NzAxMmQ0ZTASAgoACmAKWnJYChJEaWdlc3ROaWJibGVTdWZmaXgSQkJAZGI5MTlmOTdkNDkzODg0NTk0ZTM2ZTZkODFiNzAzY2QzMTIxNTM1MWFlMTc0NjY4N2U1MTVmMjY4ODI4MGU3MRICCgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5pqXHfdBhBgBCKgomCiQIARIg8Dvv7fYoLiL3vZCDGN+gAiEJAb2N5b9u5dOlpd9+9ZkQHg==",
            synchronizerId:
              "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
            createArgument: {
              consumer:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              guardianGovernance:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              namespace:
                "ntt:ff9657e4379dab3c861af7f81c6a2f30af52e02930c94482851194a971908f34",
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
                        "24a7b798eba5cd64f81fdc8c4dec5909d2e21ba48958ce5af470eeb47012d4e0",
                    },
                    {},
                  ],
                  [
                    {
                      tag: "DigestNibbleSuffix",
                      value:
                        "db919f97d493884594e36e6d81b703cd31215351ae1746687e515f2688280e71",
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
              "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00ad1df3246545bb6156e4e5f189a8f72fd26f75960881634263c2dceb82d05467ca1212207da3360a677a6f75bbb572769eb8a9927e22fc8ec4954ec3415c1d9420ec74bf",
            choice: "SetPaused",
            choiceArgument: {
              newPaused: true,
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-8293f9e7997ceb924a982bd58bcffb7b74badda37cb3084a9359524f9e845e0f",
      actAs: [
        "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
      ],
      disclosedContracts: [],
      synchronizerId:
        "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
      packageIdSelectionPreference: [
        "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 160,
              nodeId: 1,
              contractId:
                "00ad1df3246545bb6156e4e5f189a8f72fd26f75960881634263c2dceb82d05467ca1212207da3360a677a6f75bbb572769eb8a9927e22fc8ec4954ec3415c1d9420ec74bf",
              templateId:
                "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:ff9657e4379dab3c861af7f81c6a2f30af52e02930c94482851194a971908f34",
                admin:
                  "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                guardianGovernance:
                  "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                nttCustody:
                  "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                reserveCustodian:
                  "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                chainId: "75",
                managerId: "0",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd",
                },
                transceiverEmitterId: "0",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                  id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
                },
                tokenConfig: "BurnMint",
                tokenDecimals: "8",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "32843d930e5e81792d8b1e12316f75be8b7b11ea18495821e8f9071b550ba9a3",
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
                    "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
                },
                paused: false,
                configEpoch: "1",
              },
              createdEventBlob:
                "CgMyLjES6g0KRQCtHfMkZUW7YVbk5fGJqPcv0m91lgiBY0JjwtzrgtBUZ8oSEiB9ozYKZ3pvdbu1cnaeuKmSfiL8jsSVTsNBXB2UIOx0vxIDbnR0GmYKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6ZmY5NjU3ZTQzNzlkYWIzYzg2MWFmN2Y4MWM2YTJmMzBhZjUyZTAyOTMwYzk0NDgyODUxMTk0YTk3MTkwOGYzNApiCmA6XlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKYgpgOl5TZGtCdXJuQWRtaW4tczItNDBiNWYwNGI6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMjVmYzkxZjAwOTAwYzlkNTIxYWYwNjEwZDJmYjJkYmNkZDY2ZjU0ZmVjNzA0ZGQwZDFkMzBhYzM2M2ZlNmFmZAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKUQpPQk13b3JtaG9sZS1udHQ6YWNjNDQ0NjhmZmFjNDMxN2VlMzZlOWFlYjQxMjU2ODdlZjkxN2RiOTYxY2YwNjQyYmQ3ZWM1YmZkNTEyNzI1MAoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAMzI4NDNkOTMwZTVlODE3OTJkOGIxZTEyMzE2Zjc1YmU4YjdiMTFlYTE4NDk1ODIxZThmOTA3MWI1NTBiYTlhMwrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUA0aKhpTtN3n2FedMEEVe8jhckmcYhu+o2YXg55uj7wDXKEhIglfQX3Fql2crDf/bR40ymB10v6y70OzgN0o7/0gbWczIKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmOUgfCnrQYQYAQioKJgokCAESICJT/iqEPs5UptRogWlFsLxhqNCqbRIy189iue4D4UOUEB4=",
              interfaceViews: [],
              witnessParties: [
                "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              signatories: [
                "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              observers: [],
              createdAt: "2026-12-04T15:24:48.839496Z",
              packageName: "ntt",
              representativePackageId:
                "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgIIdRIEYrASMQ==",
      },
    ],
  },
  unpause: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00aefe545ba5609105cc72b6a338f07bf71d5a6c35e804eeed71482d18d0614b7fca121220bc4df8f8ed06aca07945fb299700e843a39b5c34de7fb6972036f292ea797c2c",
            choice: "SetPaused",
            choiceArgument: {
              newPaused: false,
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-8489528a85f752a05ca8ac2195b741bc49d3e7d0abce4974c74edb6e74af1a11",
      actAs: [
        "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
      ],
      disclosedContracts: [],
      synchronizerId:
        "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
      packageIdSelectionPreference: [
        "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 226,
              nodeId: 1,
              contractId:
                "00aefe545ba5609105cc72b6a338f07bf71d5a6c35e804eeed71482d18d0614b7fca121220bc4df8f8ed06aca07945fb299700e843a39b5c34de7fb6972036f292ea797c2c",
              templateId:
                "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:ff9657e4379dab3c861af7f81c6a2f30af52e02930c94482851194a971908f34",
                admin:
                  "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                guardianGovernance:
                  "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                nttCustody:
                  "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                reserveCustodian:
                  "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                chainId: "75",
                managerId: "0",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd",
                },
                transceiverEmitterId: "0",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                  id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
                },
                tokenConfig: "BurnMint",
                tokenDecimals: "8",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "32843d930e5e81792d8b1e12316f75be8b7b11ea18495821e8f9071b550ba9a3",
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
                    "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
                },
                paused: true,
                configEpoch: "1",
              },
              createdEventBlob:
                "CgMyLjES6g0KRQCu/lRbpWCRBcxytqM48Hv3HVpsNegE7u1xSC0Y0GFLf8oSEiC8Tfj47QasoHlF+ymXAOhDo5tcNN5/tpcgNvKS6nl8LBIDbnR0GmYKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6ZmY5NjU3ZTQzNzlkYWIzYzg2MWFmN2Y4MWM2YTJmMzBhZjUyZTAyOTMwYzk0NDgyODUxMTk0YTk3MTkwOGYzNApiCmA6XlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKYgpgOl5TZGtCdXJuQWRtaW4tczItNDBiNWYwNGI6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMjVmYzkxZjAwOTAwYzlkNTIxYWYwNjEwZDJmYjJkYmNkZDY2ZjU0ZmVjNzA0ZGQwZDFkMzBhYzM2M2ZlNmFmZAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKUQpPQk13b3JtaG9sZS1udHQ6YWNjNDQ0NjhmZmFjNDMxN2VlMzZlOWFlYjQxMjU2ODdlZjkxN2RiOTYxY2YwNjQyYmQ3ZWM1YmZkNTEyNzI1MAoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAMzI4NDNkOTMwZTVlODE3OTJkOGIxZTEyMzE2Zjc1YmU4YjdiMTFlYTE4NDk1ODIxZThmOTA3MWI1NTBiYTlhMwrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUA0aKhpTtN3n2FedMEEVe8jhckmcYhu+o2YXg55uj7wDXKEhIglfQX3Fql2crDf/bR40ymB10v6y70OzgN0o7/0gbWczIKBAoCEAEKBAoCGAIqXlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmOXWUI37QYQYAQioKJgokCAESIKoOEEvmsXZ9eC02e8vH5XaM1UdtN8elDwBivqzXx710EB4=",
              interfaceViews: [],
              witnessParties: [
                "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              signatories: [
                "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              observers: [],
              createdAt: "2026-12-04T15:25:57.616757Z",
              packageName: "ntt",
              representativePackageId:
                "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIngISBF/YgT8=",
      },
    ],
    managers: {
      managers: [
        {
          managerAddress:
            "25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd",
          contractId:
            "00ad1df3246545bb6156e4e5f189a8f72fd26f75960881634263c2dceb82d05467ca1212207da3360a677a6f75bbb572769eb8a9927e22fc8ec4954ec3415c1d9420ec74bf",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
          },
          reserveCustodian:
            "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
            "48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592",
          contractId:
            "00d25f0dd0078cf10886be407861b696f497831de077f704ffe2588ae0cc0dd52cca1212204ef445e49b4c3e62b66cbda7043320ddcdca4d8e60d79c59e641422fbfe4d13b",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "sdk-lock-s2",
          },
          reserveCustodian:
            "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
            "f94f29dfb96906a149d3594576f1b1db5b05e82d6c511d3bf441278a0ce832c5",
          contractId:
            "00e3b6342857201458a664a2c402ce904e1bd00935afc98cd60d82d9e61cd74e61ca1212208a329c126db67ba36605ae8affeae9c97f1c7590a61c9c3ed0a15d75c7837f6f",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "sdk-owned-s2",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
              "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "009427f65ed4b11f3e2da658b832c3217fe2fa676fb634a0079e6f7050787f8a8cca1212205bc7de40edd4a893b288ab2c928c4fd2bdba62d48a3bb3c8da855ea7afa2fd0e",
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
                "0048a1ac5ea541ed44f9a61179dfaec58136a75abb5452abe328df94cf5c9ed4baca121220c1a084eb6e6da6c74bd5e62fc768f05703a4d0d09b61a2c03802bdb36767a351",
              coreStateCid:
                "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
              consistencyLevel: "0",
              payer:
                "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              feeAllocation: null,
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-ffc60574ec9a703691740c3fea5760739dd7eb50b6cb1e66d9c2beef636e53e4",
      actAs: [
        "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
      ],
      disclosedContracts: [
        {
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:Emitter",
          contractId:
            "0048a1ac5ea541ed44f9a61179dfaec58136a75abb5452abe328df94cf5c9ed4baca121220c1a084eb6e6da6c74bd5e62fc768f05703a4d0d09b61a2c03802bdb36767a351",
          createdEventBlob:
            "CgMyLjESngUKRQBIoaxepUHtRPmmEXnfrsWBNqdau1RSq+Mo35TPXJ7UusoSEiDBoITrbm2mx0vV5i/HaPBXA6TQ0JthosA4Ar2zZ2ejURINd29ybWhvbGUtY29yZRpiCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMTk1ZmYyYWU4NDhjYWIzZTFkNzQ4Yzk4ZGFiYWI4MDAyOWYxNzM0ZDIwYjczMzBjMDVmZTE2YTliZGE2MGVjNAoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0Zjn0JlN80GEGAEIqCiYKJAgBEiD1fJJhrLibqttRApfEKzf5evp2qViF6r2DzUZS8BLqDxAe",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
        {
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:CoreState",
          contractId:
            "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
          createdEventBlob:
            "CgMyLjESowkKRQCetxNTmzXcSmoFAuxUPNzhy4thfY6BdB7EEZ8XiU+xaMoSEiAo/J3gnlWfWzQ6UPPbaGPm3e6bmeRuOgG+oDVylt1cQBINd29ybWhvbGUtY29yZRpkCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5+RDBedBhBgBCKgomCiQIARIgOdCHWmG+hXzQSgYt1z71gMLCU6N0Y96nQ78sa7EwPZwQHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
      ],
      synchronizerId:
        "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
      packageIdSelectionPreference: [
        "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430",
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
                "009427f65ed4b11f3e2da658b832c3217fe2fa676fb634a0079e6f7050787f8a8cca1212205bc7de40edd4a893b288ab2c928c4fd2bdba62d48a3bb3c8da855ea7afa2fd0e",
              templateId:
                "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:ff9657e4379dab3c861af7f81c6a2f30af52e02930c94482851194a971908f34",
                admin:
                  "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                guardianGovernance:
                  "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                nttCustody:
                  "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                reserveCustodian:
                  "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                chainId: "75",
                managerId: "0",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd",
                },
                transceiverEmitterId: "0",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                  id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
                },
                tokenConfig: "BurnMint",
                tokenDecimals: "8",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "32843d930e5e81792d8b1e12316f75be8b7b11ea18495821e8f9071b550ba9a3",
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
                    "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
                },
                paused: false,
                configEpoch: "1",
              },
              createdEventBlob:
                "CgMyLjES6g0KRQCUJ/Ze1LEfPi2mWLgywyF/4vpnb7Y0oAeeb3BQeH+KjMoSEiBbx95A7dSok7KIqyySjE/Svbpi1Io7s8jahV6nr6L9DhIDbnR0GmYKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6ZmY5NjU3ZTQzNzlkYWIzYzg2MWFmN2Y4MWM2YTJmMzBhZjUyZTAyOTMwYzk0NDgyODUxMTk0YTk3MTkwOGYzNApiCmA6XlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKYgpgOl5TZGtCdXJuQWRtaW4tczItNDBiNWYwNGI6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMjVmYzkxZjAwOTAwYzlkNTIxYWYwNjEwZDJmYjJkYmNkZDY2ZjU0ZmVjNzA0ZGQwZDFkMzBhYzM2M2ZlNmFmZAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKUQpPQk13b3JtaG9sZS1udHQ6YWNjNDQ0NjhmZmFjNDMxN2VlMzZlOWFlYjQxMjU2ODdlZjkxN2RiOTYxY2YwNjQyYmQ3ZWM1YmZkNTEyNzI1MAoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAMzI4NDNkOTMwZTVlODE3OTJkOGIxZTEyMzE2Zjc1YmU4YjdiMTFlYTE4NDk1ODIxZThmOTA3MWI1NTBiYTlhMwrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUA0aKhpTtN3n2FedMEEVe8jhckmcYhu+o2YXg55uj7wDXKEhIglfQX3Fql2crDf/bR40ymB10v6y70OzgN0o7/0gbWczIKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmOU37fn7QYQYAQioKJgokCAESIIlAbOSIie04+pmvC50BEm+TuHkZHiHEBE4iPdD7iRvkEB4=",
              interfaceViews: [],
              witnessParties: [
                "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              signatories: [
                "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              observers: [],
              createdAt: "2026-12-04T15:26:03.606861Z",
              packageName: "ntt",
              representativePackageId:
                "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIoAISBDoqSN4=",
      },
    ],
    flowUrl:
      "/v1/flows/transfer?manager=25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "009427f65ed4b11f3e2da658b832c3217fe2fa676fb634a0079e6f7050787f8a8cca1212205bc7de40edd4a893b288ab2c928c4fd2bdba62d48a3bb3c8da855ea7afa2fd0e",
          createdEventBlob:
            "CgMyLjES6g0KRQCUJ/Ze1LEfPi2mWLgywyF/4vpnb7Y0oAeeb3BQeH+KjMoSEiBbx95A7dSok7KIqyySjE/Svbpi1Io7s8jahV6nr6L9DhIDbnR0GmYKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6ZmY5NjU3ZTQzNzlkYWIzYzg2MWFmN2Y4MWM2YTJmMzBhZjUyZTAyOTMwYzk0NDgyODUxMTk0YTk3MTkwOGYzNApiCmA6XlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmMKYTpfU2RrTnR0Q3VzdG9keS1zMi1jODEyYTc2ZDo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKYgpgOl5TZGtCdXJuQWRtaW4tczItNDBiNWYwNGI6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMjVmYzkxZjAwOTAwYzlkNTIxYWYwNjEwZDJmYjJkYmNkZDY2ZjU0ZmVjNzA0ZGQwZDFkMzBhYzM2M2ZlNmFmZAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKUQpPQk13b3JtaG9sZS1udHQ6YWNjNDQ0NjhmZmFjNDMxN2VlMzZlOWFlYjQxMjU2ODdlZjkxN2RiOTYxY2YwNjQyYmQ3ZWM1YmZkNTEyNzI1MAoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAMzI4NDNkOTMwZTVlODE3OTJkOGIxZTEyMzE2Zjc1YmU4YjdiMTFlYTE4NDk1ODIxZThmOTA3MWI1NTBiYTlhMwrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUA0aKhpTtN3n2FedMEEVe8jhckmcYhu+o2YXg55uj7wDXKEhIglfQX3Fql2crDf/bR40ymB10v6y70OzgN0o7/0gbWczIKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zMi00MGI1ZjA0Yjo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmOU37fn7QYQYAQioKJgokCAESIIlAbOSIie04+pmvC50BEm+TuHkZHiHEBE4iPdD7iRvkEB4=",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            namespace:
              "ntt:ff9657e4379dab3c861af7f81c6a2f30af52e02930c94482851194a971908f34",
            admin:
              "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            nttCustody:
              "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            reserveCustodian:
              "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            chainId: "75",
            managerId: "0",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd",
            },
            transceiverEmitterId: "0",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
            },
            tokenConfig: "BurnMint",
            tokenDecimals: "8",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "32843d930e5e81792d8b1e12316f75be8b7b11ea18495821e8f9071b550ba9a3",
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
                "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
            },
            paused: false,
            configEpoch: "1",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:Emitter",
          contractId:
            "0048a1ac5ea541ed44f9a61179dfaec58136a75abb5452abe328df94cf5c9ed4baca121220c1a084eb6e6da6c74bd5e62fc768f05703a4d0d09b61a2c03802bdb36767a351",
          createdEventBlob:
            "CgMyLjESngUKRQBIoaxepUHtRPmmEXnfrsWBNqdau1RSq+Mo35TPXJ7UusoSEiDBoITrbm2mx0vV5i/HaPBXA6TQ0JthosA4Ar2zZ2ejURINd29ybWhvbGUtY29yZRpiCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMTk1ZmYyYWU4NDhjYWIzZTFkNzQ4Yzk4ZGFiYWI4MDAyOWYxNzM0ZDIwYjczMzBjMDVmZTE2YTliZGE2MGVjNAoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0Zjn0JlN80GEGAEIqCiYKJAgBEiD1fJJhrLibqttRApfEKzf5evp2qViF6r2DzUZS8BLqDxAe",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            owner:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            emitterId: "0",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "195ff2ae848cab3e1d748c98dabab80029f1734d20b7330c05fe16a9bda60ec4",
            },
            sequence: "3",
          },
        },
        {
          role: "CoreState",
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:CoreState",
          contractId:
            "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
          createdEventBlob:
            "CgMyLjESowkKRQCetxNTmzXcSmoFAuxUPNzhy4thfY6BdB7EEZ8XiU+xaMoSEiAo/J3gnlWfWzQ6UPPbaGPm3e6bmeRuOgG+oDVylt1cQBINd29ybWhvbGUtY29yZRpkCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5+RDBedBhBgBCKgomCiQIARIgOdCHWmG+hXzQSgYt1z71gMLCU6N0Y96nQ78sa7EwPZwQHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
                "SdkFeeInstrumentAdmin-s2-4f1df03a::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s2-9b3970be::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "committed canonical CoinFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
          createdEventBlob:
            "CgMyLjES0wMKRQDRoqGlO03efYV50wQRV7yOFySZxiG76jZheDnm6PvANcoSEiCV9BfcWqXZysN/9tHjTKYHXS/rLvQ7OA3Sjv/SBtZzMhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5dtjredBhBgBCKgomCiQIARIgv48LsvlBfvOHYIRHb+lml1L118TwOhC/KLZLKhXJG04QHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd",
          contractId:
            "009427f65ed4b11f3e2da658b832c3217fe2fa676fb634a0079e6f7050787f8a8cca1212205bc7de40edd4a893b288ab2c928c4fd2bdba62d48a3bb3c8da855ea7afa2fd0e",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
          },
          reserveCustodian:
            "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
            "48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592",
          contractId:
            "00d25f0dd0078cf10886be407861b696f497831de077f704ffe2588ae0cc0dd52cca1212204ef445e49b4c3e62b66cbda7043320ddcdca4d8e60d79c59e641422fbfe4d13b",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "sdk-lock-s2",
          },
          reserveCustodian:
            "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
            "f94f29dfb96906a149d3594576f1b1db5b05e82d6c511d3bf441278a0ce832c5",
          contractId:
            "00e3b6342857201458a664a2c402ce904e1bd00935afc98cd60d82d9e61cd74e61ca1212208a329c126db67ba36605ae8affeae9c97f1c7590a61c9c3ed0a15d75c7837f6f",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "sdk-owned-s2",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
              "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00e3b6342857201458a664a2c402ce904e1bd00935afc98cd60d82d9e61cd74e61ca1212208a329c126db67ba36605ae8affeae9c97f1c7590a61c9c3ed0a15d75c7837f6f",
            choice: "ProposeAdminTransfer",
            choiceArgument: {
              newAdmin:
                "SdkOther-s2-2d0cd0f1::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            },
          },
        },
      ],
      commandId:
        "ntt-admin-propose-fa0d8a4cd058c013d73ca2dd48f9d0e820f231be47d560e5cafa501a6f77539c",
      actAs: [
        "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
      ],
      disclosedContracts: [],
      synchronizerId:
        "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
      packageIdSelectionPreference: [
        "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 187,
              nodeId: 1,
              contractId:
                "00e3b6342857201458a664a2c402ce904e1bd00935afc98cd60d82d9e61cd74e61ca1212208a329c126db67ba36605ae8affeae9c97f1c7590a61c9c3ed0a15d75c7837f6f",
              templateId:
                "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:3ae2d55910d882167a9465393ad3e85fe053978b3fcaf596e6bd3a3c5eb0c5e5",
                admin:
                  "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                guardianGovernance:
                  "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                nttCustody:
                  "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                reserveCustodian:
                  "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                chainId: "75",
                managerId: "2",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "f94f29dfb96906a149d3594576f1b1db5b05e82d6c511d3bf441278a0ce832c5",
                },
                transceiverEmitterId: "2",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                  id: "sdk-owned-s2",
                },
                tokenConfig: "LockUnlock",
                tokenDecimals: "10",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "b02aca9986c52bc3fe708d7947a1f773bcd3184bb421ce9233293f862cedb47f",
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
                    "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
                },
                paused: false,
                configEpoch: "1",
              },
              createdEventBlob:
                "CgMyLjESrQ0KRQDjtjQoVyAUWKZkosQCzpBOG9AJNa/JjNYNgtnmHNdOYcoSEiCKMpwSbbZ7o2YFror/6unJfxx1kKYcnD7QoV11x4N/bxIDbnR0GmYKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIilglqkwkKSApGQkRudHQ6M2FlMmQ1NTkxMGQ4ODIxNjdhOTQ2NTM5M2FkM2U4NWZlMDUzOTc4YjNmY2FmNTk2ZTZiZDNhM2M1ZWIwYzVlNQpjCmE6X1Nka093bmVkQWRtaW4tczItZmI5YTBmNTg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgpjCmE6X1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmMKYTpfU2RrT3duZWRBZG1pbi1zMi1mYjlhMGY1ODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkBmOTRmMjlkZmI5NjkwNmExNDlkMzU5NDU3NmYxYjFkYjViMDVlODJkNmM1MTFkM2JmNDQxMjc4YTBjZTgzMmM1CgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmChAKDkIMc2RrLW93bmVkLXMyChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQGIwMmFjYTk5ODZjNTJiYzNmZTcwOGQ3OTQ3YTFmNzczYmNkMzE4NGJiNDIxY2U5MjMzMjkzZjg2MmNlZGI0N2YK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFANGioaU7Td59hXnTBBFXvI4XJJnGIbvqNmF4Oebo+8A1yhISIJX0F9xapdnKw3/20eNMpgddL+su9Ds4DdKO/9IG1nMyCgQKAhAACgQKAhgCKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmKl9TZGtOdHRDdXN0b2R5LXMyLWM4MTJhNzZkOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZipfU2RrT3duZWRBZG1pbi1zMi1mYjlhMGY1ODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5mWZAetBhBgBCKgomCiQIARIgvTD44xMhVxrMFKfO61u1gSTsnxdr+tH3v9hw7M8ARN4QHg==",
              interfaceViews: [],
              witnessParties: [
                "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              signatories: [
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              observers: [],
              createdAt: "2026-12-04T15:24:52.396697Z",
              packageName: "ntt",
              representativePackageId:
                "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIwQESBJWjso4=",
      },
    ],
  },
  accept: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:AdminTransferProposal",
            contractId:
              "00544c6126d37be42617bce711bac4e7c168f5395372c0f6a0045ec6e8881b08cbca1212200c93e6b004191915f1c90c6b4d7b0faadb38cb8a2e721c52024e71c210cea1b0",
            choice: "AcceptAdminTransfer",
            choiceArgument: {
              managerCid:
                "00e3b6342857201458a664a2c402ce904e1bd00935afc98cd60d82d9e61cd74e61ca1212208a329c126db67ba36605ae8affeae9c97f1c7590a61c9c3ed0a15d75c7837f6f",
              ledgerCid:
                "003ed1113eec2ca7b0229f22cd4f7b89ee28697935eb8397804210bbe9995b57c7ca1212204673c8aee0dc9d2dd2407e781302414d411444bcfea7a2c0edd5955864eac624",
              vettedFactory: {
                tag: "TransferFactoryCid",
                value:
                  "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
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
        "wormhole-sdk-d9e7e4925a0802273d0c02d08d7832e5054b31b5b1b2a0d06f985d0714cb960c",
      actAs: [
        "SdkOther-s2-2d0cd0f1::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
      ],
      disclosedContracts: [
        {
          templateId:
            "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00e3b6342857201458a664a2c402ce904e1bd00935afc98cd60d82d9e61cd74e61ca1212208a329c126db67ba36605ae8affeae9c97f1c7590a61c9c3ed0a15d75c7837f6f",
          createdEventBlob:
            "CgMyLjESrQ0KRQDjtjQoVyAUWKZkosQCzpBOG9AJNa/JjNYNgtnmHNdOYcoSEiCKMpwSbbZ7o2YFror/6unJfxx1kKYcnD7QoV11x4N/bxIDbnR0GmYKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIilglqkwkKSApGQkRudHQ6M2FlMmQ1NTkxMGQ4ODIxNjdhOTQ2NTM5M2FkM2U4NWZlMDUzOTc4YjNmY2FmNTk2ZTZiZDNhM2M1ZWIwYzVlNQpjCmE6X1Nka093bmVkQWRtaW4tczItZmI5YTBmNTg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgpjCmE6X1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmMKYTpfU2RrT3duZWRBZG1pbi1zMi1mYjlhMGY1ODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkBmOTRmMjlkZmI5NjkwNmExNDlkMzU5NDU3NmYxYjFkYjViMDVlODJkNmM1MTFkM2JmNDQxMjc4YTBjZTgzMmM1CgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmChAKDkIMc2RrLW93bmVkLXMyChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQGIwMmFjYTk5ODZjNTJiYzNmZTcwOGQ3OTQ3YTFmNzczYmNkMzE4NGJiNDIxY2U5MjMzMjkzZjg2MmNlZGI0N2YK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFANGioaU7Td59hXnTBBFXvI4XJJnGIbvqNmF4Oebo+8A1yhISIJX0F9xapdnKw3/20eNMpgddL+su9Ds4DdKO/9IG1nMyCgQKAhAACgQKAhgCKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmKl9TZGtOdHRDdXN0b2R5LXMyLWM4MTJhNzZkOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZipfU2RrT3duZWRBZG1pbi1zMi1mYjlhMGY1ODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5mWZAetBhBgBCKgomCiQIARIgvTD44xMhVxrMFKfO61u1gSTsnxdr+tH3v9hw7M8ARN4QHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
        {
          templateId:
            "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "003ed1113eec2ca7b0229f22cd4f7b89ee28697935eb8397804210bbe9995b57c7ca1212204673c8aee0dc9d2dd2407e781302414d411444bcfea7a2c0edd5955864eac624",
          createdEventBlob:
            "CgMyLjESgQYKRQA+0RE+7CynsCKfIs1Pe4nuKGl5NeuDl4BCELvpmVtXx8oSEiBGc8iu4NydLdJAfngTAkFNQRREvP6nosDt1ZVYZOrGJBIDbnR0GmcKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsoCascCCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgpjCmE6X1Nka093bmVkQWRtaW4tczItZmI5YTBmNTg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkBmOTRmMjlkZmI5NjkwNmExNDlkMzU5NDU3NmYxYjFkYjViMDVlODJkNmM1MTFkM2JmNDQxMjc4YTBjZTgzMmM1ChAKDjIMMC4wMDAwMDAwMDAwCgQKAloAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmMl9TZGtPd25lZEFkbWluLXMyLWZiOWEwZjU4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZjklYzp60GEGAEIqCiYKJAgBEiCEJwOyowCfSl7TGXaOMPFnMJomZ7VxBwuaZ07rb6pc/RAe",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
        },
      ],
      synchronizerId:
        "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
      packageIdSelectionPreference: [
        "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 254,
              nodeId: 1,
              contractId:
                "00544c6126d37be42617bce711bac4e7c168f5395372c0f6a0045ec6e8881b08cbca1212200c93e6b004191915f1c90c6b4d7b0faadb38cb8a2e721c52024e71c210cea1b0",
              templateId:
                "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:AdminTransferProposal",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                admin:
                  "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                guardianGovernance:
                  "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                newAdmin:
                  "SdkOther-s2-2d0cd0f1::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "f94f29dfb96906a149d3594576f1b1db5b05e82d6c511d3bf441278a0ce832c5",
                },
                configEpoch: "1",
              },
              createdEventBlob:
                "CgMyLjEStQcKRQBUTGEm03vkJhe85xG6xOfBaPU5U3LA9qAEXsboiBsIy8oSEiAMk+awBBkZFfHJDGtNew+q2zjLii5yHFICTnHCEM6hsBIDbnR0GnEKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaFUFkbWluVHJhbnNmZXJQcm9wb3NhbCKYA2qVAwpjCmE6X1Nka093bmVkQWRtaW4tczItZmI5YTBmNTg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgpeClw6WlNka090aGVyLXMyLTJkMGNkMGYxOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZjk0ZjI5ZGZiOTY5MDZhMTQ5ZDM1OTQ1NzZmMWIxZGI1YjA1ZTgyZDZjNTExZDNiZjQ0MTI3OGEwY2U4MzJjNQoECgIYAipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZipfU2RrT3duZWRBZG1pbi1zMi1mYjlhMGY1ODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYyWlNka090aGVyLXMyLTJkMGNkMGYxOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZjnxAqSA0GEGAEIqCiYKJAgBEiCGbIA9fGQUeWah2JDs0S+ORhX4NLn+XDryO6moeZtwyhAe",
              interfaceViews: [],
              witnessParties: [
                "SdkOther-s2-2d0cd0f1::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              signatories: [
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
                "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              observers: [
                "SdkOther-s2-2d0cd0f1::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              ],
              createdAt: "2026-12-04T15:26:39.588081Z",
              packageName: "ntt",
              representativePackageId:
                "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIxAISBEQ7mAk=",
      },
    ],
    flowUrl:
      "/v1/flows/transfer?manager=f94f29dfb96906a149d3594576f1b1db5b05e82d6c511d3bf441278a0ce832c5",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00e3b6342857201458a664a2c402ce904e1bd00935afc98cd60d82d9e61cd74e61ca1212208a329c126db67ba36605ae8affeae9c97f1c7590a61c9c3ed0a15d75c7837f6f",
          createdEventBlob:
            "CgMyLjESrQ0KRQDjtjQoVyAUWKZkosQCzpBOG9AJNa/JjNYNgtnmHNdOYcoSEiCKMpwSbbZ7o2YFror/6unJfxx1kKYcnD7QoV11x4N/bxIDbnR0GmYKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIilglqkwkKSApGQkRudHQ6M2FlMmQ1NTkxMGQ4ODIxNjdhOTQ2NTM5M2FkM2U4NWZlMDUzOTc4YjNmY2FmNTk2ZTZiZDNhM2M1ZWIwYzVlNQpjCmE6X1Nka093bmVkQWRtaW4tczItZmI5YTBmNTg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgpjCmE6X1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmMKYTpfU2RrT3duZWRBZG1pbi1zMi1mYjlhMGY1ODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkBmOTRmMjlkZmI5NjkwNmExNDlkMzU5NDU3NmYxYjFkYjViMDVlODJkNmM1MTFkM2JmNDQxMjc4YTBjZTgzMmM1CgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmChAKDkIMc2RrLW93bmVkLXMyChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQGIwMmFjYTk5ODZjNTJiYzNmZTcwOGQ3OTQ3YTFmNzczYmNkMzE4NGJiNDIxY2U5MjMzMjkzZjg2MmNlZGI0N2YK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFANGioaU7Td59hXnTBBFXvI4XJJnGIbvqNmF4Oebo+8A1yhISIJX0F9xapdnKw3/20eNMpgddL+su9Ds4DdKO/9IG1nMyCgQKAhAACgQKAhgCKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmKl9TZGtOdHRDdXN0b2R5LXMyLWM4MTJhNzZkOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZipfU2RrT3duZWRBZG1pbi1zMi1mYjlhMGY1ODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5mWZAetBhBgBCKgomCiQIARIgvTD44xMhVxrMFKfO61u1gSTsnxdr+tH3v9hw7M8ARN4QHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            namespace:
              "ntt:3ae2d55910d882167a9465393ad3e85fe053978b3fcaf596e6bd3a3c5eb0c5e5",
            admin:
              "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            nttCustody:
              "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            reserveCustodian:
              "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            chainId: "75",
            managerId: "2",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "f94f29dfb96906a149d3594576f1b1db5b05e82d6c511d3bf441278a0ce832c5",
            },
            transceiverEmitterId: "2",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              id: "sdk-owned-s2",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "b02aca9986c52bc3fe708d7947a1f773bcd3184bb421ce9233293f862cedb47f",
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
                "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
            },
            paused: false,
            configEpoch: "1",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:Emitter",
          contractId:
            "000a46a36ed2dbe7033d4e3961bb2de26bafb754acda704cbf6982faec7140c2b3ca12122016177ba22c82187e704952eabfc768c87f5b9ff491f21962e0e150df71a5964f",
          createdEventBlob:
            "CgMyLjESngUKRQAKRqNu0tvnAz1OOWG7LeJrr7dUrNpwTL9pgvrscUDCs8oSEiAWF3uiLIIYfnBJUuq/x2jIf1uf9JHyGWLg4VDfcaWWTxINd29ybWhvbGUtY29yZRpiCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYBApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJANWJhODMxYmE3MjkzZjhkOGUxNzkxNWMwMTlmNmVhNTg3MmE2NmQ1Yzk1OWRiMjg3NTJhOTE4NmM5YTgwY2QyNAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZjmZZkB60GEGAEIqCiYKJAgBEiAb7TQO+I6lb5tOeBdLwcXZxfkGSS+38VJtghnFduuOBhAe",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            owner:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            emitterId: "2",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "5ba831ba7293f8d8e17915c019f6ea5872a66d5c959db28752a9186c9a80cd24",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:CoreState",
          contractId:
            "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
          createdEventBlob:
            "CgMyLjESowkKRQCetxNTmzXcSmoFAuxUPNzhy4thfY6BdB7EEZ8XiU+xaMoSEiAo/J3gnlWfWzQ6UPPbaGPm3e6bmeRuOgG+oDVylt1cQBINd29ybWhvbGUtY29yZRpkCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5+RDBedBhBgBCKgomCiQIARIgOdCHWmG+hXzQSgYt1z71gMLCU6N0Y96nQ78sa7EwPZwQHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
                "SdkFeeInstrumentAdmin-s2-4f1df03a::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s2-9b3970be::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "003ed1113eec2ca7b0229f22cd4f7b89ee28697935eb8397804210bbe9995b57c7ca1212204673c8aee0dc9d2dd2407e781302414d411444bcfea7a2c0edd5955864eac624",
          createdEventBlob:
            "CgMyLjESgQYKRQA+0RE+7CynsCKfIs1Pe4nuKGl5NeuDl4BCELvpmVtXx8oSEiBGc8iu4NydLdJAfngTAkFNQRREvP6nosDt1ZVYZOrGJBIDbnR0GmcKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsoCascCCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgpjCmE6X1Nka093bmVkQWRtaW4tczItZmI5YTBmNTg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkBmOTRmMjlkZmI5NjkwNmExNDlkMzU5NDU3NmYxYjFkYjViMDVlODJkNmM1MTFkM2JmNDQxMjc4YTBjZTgzMmM1ChAKDjIMMC4wMDAwMDAwMDAwCgQKAloAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmMl9TZGtPd25lZEFkbWluLXMyLWZiOWEwZjU4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZjklYzp60GEGAEIqCiYKJAgBEiCEJwOyowCfSl7TGXaOMPFnMJomZ7VxBwuaZ07rb6pc/RAe",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            admin:
              "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "f94f29dfb96906a149d3594576f1b1db5b05e82d6c511d3bf441278a0ce832c5",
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
            "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
          createdEventBlob:
            "CgMyLjES0wMKRQDRoqGlO03efYV50wQRV7yOFySZxiG76jZheDnm6PvANcoSEiCV9BfcWqXZysN/9tHjTKYHXS/rLvQ7OA3Sjv/SBtZzMhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5dtjredBhBgBCKgomCiQIARIgv48LsvlBfvOHYIRHb+lml1L118TwOhC/KLZLKhXJG04QHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
            "25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd",
          contractId:
            "00957109e4ff40436e576644d7a96335bad0dfb38340737926b6b7764f14608d49ca1212203ffd8361d00d74d52fe72b87211d8e2af1b6092fd18eaca81bb70cd37fdb8c9a",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
          },
          reserveCustodian:
            "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
        {
          managerAddress:
            "48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592",
          contractId:
            "00d25f0dd0078cf10886be407861b696f497831de077f704ffe2588ae0cc0dd52cca1212204ef445e49b4c3e62b66cbda7043320ddcdca4d8e60d79c59e641422fbfe4d13b",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "sdk-lock-s2",
          },
          reserveCustodian:
            "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
            "f94f29dfb96906a149d3594576f1b1db5b05e82d6c511d3bf441278a0ce832c5",
          contractId:
            "00e3b6342857201458a664a2c402ce904e1bd00935afc98cd60d82d9e61cd74e61ca1212208a329c126db67ba36605ae8affeae9c97f1c7590a61c9c3ed0a15d75c7837f6f",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "sdk-owned-s2",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s2-fb9a0f58::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
      "/v1/flows/transfer?manager=f94f29dfb96906a149d3594576f1b1db5b05e82d6c511d3bf441278a0ce832c5",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "005cf53a534a45f7416d966d57a2dc9c6feaf272eac588e8038319897a5a186084ca12122098fdf6f78aaeeead905eeb524bc993147f29f9875247d0806f70bf16973a8766",
          createdEventBlob:
            "CgMyLjESng0KRQBc9TpTSkX3QW2WbVei3Jxv6vJy6sWI6AODGYl6WhhghMoSEiCY/fb3iq7urZBe61JLyZMUfyn5h1JH0IBvcL8WlzqHZhIDbnR0GmYKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIijAlqiQkKSApGQkRudHQ6M2FlMmQ1NTkxMGQ4ODIxNjdhOTQ2NTM5M2FkM2U4NWZlMDUzOTc4YjNmY2FmNTk2ZTZiZDNhM2M1ZWIwYzVlNQpeClw6WlNka090aGVyLXMyLTJkMGNkMGYxOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKYwphOl9TZGtOdHRDdXN0b2R5LXMyLWM4MTJhNzZkOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgpeClw6WlNka090aGVyLXMyLTJkMGNkMGYxOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoFCgMYlgEKBAoCGAQKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQGY5NGYyOWRmYjk2OTA2YTE0OWQzNTk0NTc2ZjFiMWRiNWIwNWU4MmQ2YzUxMWQzYmY0NDEyNzhhMGNlODMyYzUKBAoCGAQKhAEKgQFqfwprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKEAoOQgxzZGstb3duZWQtczIKEAoOegwKCkxvY2tVbmxvY2sKBAoCGBQKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAYjAyYWNhOTk4NmM1MmJjM2ZlNzA4ZDc5NDdhMWY3NzNiY2QzMTg0YmI0MjFjZTkyMzMyOTNmODYyY2VkYjQ3ZgrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KElRyYW5zZmVyRmFjdG9yeUNpZBJHSkUA0aKhpTtN3n2FedMEEVe8jhckmcYhu+o2YXg55uj7wDXKEhIglfQX3Fql2crDf/bR40ymB10v6y70OzgN0o7/0gbWczIKBAoCEAAKBAoCGAQqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqX1Nka050dEN1c3RvZHktczItYzgxMmE3NmQ6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmKlpTZGtPdGhlci1zMi0yZDBjZDBmMTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5RFGpgNBhBgBCKgomCiQIARIg49sM/2SSUt2lGMwNMhVgpLnnJwvfUu7OL9wuVBDXqhYQHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            namespace:
              "ntt:3ae2d55910d882167a9465393ad3e85fe053978b3fcaf596e6bd3a3c5eb0c5e5",
            admin:
              "SdkOther-s2-2d0cd0f1::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            nttCustody:
              "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            reserveCustodian:
              "SdkOther-s2-2d0cd0f1::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            chainId: "75",
            managerId: "2",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "f94f29dfb96906a149d3594576f1b1db5b05e82d6c511d3bf441278a0ce832c5",
            },
            transceiverEmitterId: "2",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              id: "sdk-owned-s2",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "b02aca9986c52bc3fe708d7947a1f773bcd3184bb421ce9233293f862cedb47f",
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
                "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
            },
            paused: false,
            configEpoch: "2",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:Emitter",
          contractId:
            "000a46a36ed2dbe7033d4e3961bb2de26bafb754acda704cbf6982faec7140c2b3ca12122016177ba22c82187e704952eabfc768c87f5b9ff491f21962e0e150df71a5964f",
          createdEventBlob:
            "CgMyLjESngUKRQAKRqNu0tvnAz1OOWG7LeJrr7dUrNpwTL9pgvrscUDCs8oSEiAWF3uiLIIYfnBJUuq/x2jIf1uf9JHyGWLg4VDfcaWWTxINd29ybWhvbGUtY29yZRpiCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczItZDRkOTUxMzg6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYBApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJANWJhODMxYmE3MjkzZjhkOGUxNzkxNWMwMTlmNmVhNTg3MmE2NmQ1Yzk1OWRiMjg3NTJhOTE4NmM5YTgwY2QyNAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZjmZZkB60GEGAEIqCiYKJAgBEiAb7TQO+I6lb5tOeBdLwcXZxfkGSS+38VJtghnFduuOBhAe",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            owner:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            emitterId: "2",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "5ba831ba7293f8d8e17915c019f6ea5872a66d5c959db28752a9186c9a80cd24",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "2b142817d7d68c507498823771c9fa0b9ed5c660cb9233a33b0d19ce5537399f:Wormhole.Core.State:CoreState",
          contractId:
            "009eb713539b35dc4a6a0502ec543cdce1cb8b617d8e81741ec4119f17894fb168ca12122028fc9de09e559f5b343a50f3db6863e6ddee9b99e46e3a01bea0357296dd5c40",
          createdEventBlob:
            "CgMyLjESowkKRQCetxNTmzXcSmoFAuxUPNzhy4thfY6BdB7EEZ8XiU+xaMoSEiAo/J3gnlWfWzQ6UPPbaGPm3e6bmeRuOgG+oDVylt1cQBINd29ybWhvbGUtY29yZRpkCkAyYjE0MjgxN2Q3ZDY4YzUwNzQ5ODgyMzc3MWM5ZmEwYjllZDVjNjYwY2I5MjMzYTMzYjBkMTljZTU1MzczOTlmEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zMi00ZjFkZjAzYTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXMyLTliMzk3MGJlOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgoECgIYACpfU2RrRmVlQ3VzdG9keS1zMi05YjM5NzBiZTo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5+RDBedBhBgBCKgomCiQIARIgOdCHWmG+hXzQSgYt1z71gMLCU6N0Y96nQ78sa7EwPZwQHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
                "SdkFeeInstrumentAdmin-s2-4f1df03a::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s2-9b3970be::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "005ef41fb4ecadf0eae1e9f6384ae54b750f09f4ce1c765ac7c1e90977dba3515cca1212206002442246e3bf8f358e7381f17ba28f7dade6c883eb3df8069edf4b617c8eb9",
          createdEventBlob:
            "CgMyLjES9wUKRQBe9B+07K3w6uHp9jhK5Ut1Dwn0zhx2WsfB6Ql326NRXMoSEiBgAkQiRuO/jzWOc4Hxe6KPfa3myIPrPfgGnt9LYXyOuRIDbnR0GmcKQDU2MWUyZWIzZjk0OTNhMTNkYzE5YjNjMDk2ODhlOTNmYmMyZTgwZjRmMDEyMGU0MTc5N2E5YmQ5YWRiMmM0MzASCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsUCasICCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgpeClw6WlNka090aGVyLXMyLTJkMGNkMGYxOjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZgpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZjk0ZjI5ZGZiOTY5MDZhMTQ5ZDM1OTQ1NzZmMWIxZGI1YjA1ZTgyZDZjNTExZDNiZjQ0MTI3OGEwY2U4MzJjNQoQCg4yDDAuMDAwMDAwMDAwMAoECgJaACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXMyLWQ0ZDk1MTM4OjoxMjIwMzZkZjE1ZTg0YWY1Y2MwYTQzYWE4MDc5NzFlNDA2OWQyYjExZDBjOTUyNWI0M2ViMTczNDkxMDJlOTI1MGM0ZjJaU2RrT3RoZXItczItMmQwY2QwZjE6OjEyMjAzNmRmMTVlODRhZjVjYzBhNDNhYTgwNzk3MWU0MDY5ZDJiMTFkMGM5NTI1YjQzZWIxNzM0OTEwMmU5MjUwYzRmOURRqYDQYQYAQioKJgokCAESIJFZqWCjV2WO6ghAd9VhA117CrYxNGwTaei+sqUHXXxiEB4=",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            admin:
              "SdkOther-s2-2d0cd0f1::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "f94f29dfb96906a149d3594576f1b1db5b05e82d6c511d3bf441278a0ce832c5",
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
            "00d1a2a1a53b4dde7d8579d3041157bc8e172499c621bbea36617839e6e8fbc035ca12122095f417dc5aa5d9cac37ff6d1e34ca6075d2feb2ef43b380dd28effd206d67332",
          createdEventBlob:
            "CgMyLjES0wMKRQDRoqGlO03efYV50wQRV7yOFySZxiG76jZheDnm6PvANcoSEiCV9BfcWqXZysN/9tHjTKYHXS/rLvQ7OA3Sjv/SBtZzMhINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGYqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zMi1kNGQ5NTEzODo6MTIyMDM2ZGYxNWU4NGFmNWNjMGE0M2FhODA3OTcxZTQwNjlkMmIxMWQwYzk1MjViNDNlYjE3MzQ5MTAyZTkyNTBjNGY5dtjredBhBgBCKgomCiQIARIgv48LsvlBfvOHYIRHb+lml1L118TwOhC/KLZLKhXJG04QHg==",
          synchronizerId:
            "synchronizer-1::1220d5f69016d9188484ce32f8d30d5b59aeecd289134064aa48d245c41424f0adc6",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
            "25fc91f00900c9d521af0610d2fb2dbcdd66f54fec704dd0d1d30ac363fe6afd",
          contractId:
            "00957109e4ff40436e576644d7a96335bad0dfb38340737926b6b7764f14608d49ca1212203ffd8361d00d74d52fe72b87211d8e2af1b6092fd18eaca81bb70cd37fdb8c9a",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "wormhole-ntt:acc44468ffac4317ee36e9aeb4125687ef917db961cf0642bd7ec5bfd5127250",
          },
          reserveCustodian:
            "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s2-40b5f04b::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
        {
          managerAddress:
            "48e25faf61c0cd14fdfe90b016b346106528e7f40ba75bf93064da1be8ba4592",
          contractId:
            "00d25f0dd0078cf10886be407861b696f497831de077f704ffe2588ae0cc0dd52cca1212204ef445e49b4c3e62b66cbda7043320ddcdca4d8e60d79c59e641422fbfe4d13b",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "sdk-lock-s2",
          },
          reserveCustodian:
            "SdkNttCustody-s2-c812a76d::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
            "f94f29dfb96906a149d3594576f1b1db5b05e82d6c511d3bf441278a0ce832c5",
          contractId:
            "005cf53a534a45f7416d966d57a2dc9c6feaf272eac588e8038319897a5a186084ca12122098fdf6f78aaeeead905eeb524bc993147f29f9875247d0806f70bf16973a8766",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s2-d4d95138::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
            id: "sdk-owned-s2",
          },
          reserveCustodian:
            "SdkOther-s2-2d0cd0f1::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOther-s2-2d0cd0f1::122036df15e84af5cc0a43aa807971e4069d2b11d0c9525b43eb17349102e9250c4f",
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
