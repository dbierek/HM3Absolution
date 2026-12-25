// The Peacock plugin of NavKit.HMAAbsolution, exported from NavKit.
const { log, LogLevel } = require("@peacockproject/core/loggingInterop")
const {
	getVersionedConfig
} = require("@peacockproject/core/configSwizzleManager")
const { getUserData } = require("@peacockproject/core/databaseHandler")

module.exports = function navKitCampaignPlugin(controller) {
	controller.addMission({
		Data: {
			EnableSaving: true,
			Objectives: [
				{
					Id: "8067cee7-31a7-8f3e-a7cd-61571f116797",
					Category: "primary",
					ObjectiveType: "setpiece",
					DisplayAsKillObjective: true,
					ForceShowOnLoadingScreen: true,
					IsHidden: false,
					BriefingName:
						"$($repository 124a795b-f1be-8815-a8c7-033946dd7d89).Name",
					Image: "images/navkit/hma_absolution/target_1.jpg",
					HUDTemplate: { display: "Eliminate King" },
					BriefingText: "Eliminate King",
					SuccessEvent: {
						EventName: "Kill",
						EventValues: {
							RepositoryId:
								"124a795b-f1be-8815-a8c7-033946dd7d89"
						}
					}
				}
			],
			GameDifficulties: [
				{ Difficulty: "easy", Bricks: [] },
				{ Difficulty: "normal", Bricks: [] },
				{ Difficulty: "hard", Bricks: [] }
			],
			Bricks: [],
			DevOnlyBricks: [],
			Entrances: ["7d5771d7-9623-8210-a83e-bb9f8c774181"],
			GameChangers: [],
			GameChangerReferences: []
		},
		Metadata: {
			Id: "f1ee2d9a-f65d-8d95-ac74-be4a445b26fe",
			IsPublished: true,
			Title: "UI_NAVKIT_HMA_ABSOLUTION_TITLE",
			Description: "UI_NAVKIT_HMA_ABSOLUTION_DESC",
			CodeName_Hint: "Absolution",
			ScenePath:
				"assembly:/_pro/scenes/navkit/absolution/scene_absolution.entity",
			TileImage: "images/navkit/hma_absolution/tile.jpg",
			Location: "LOCATION_NAVKIT_HMA_ABSOLUTION",
			LastUpdate: "2026-01-01T00:00:00.000Z",
			CreationTimestamp: "2026-01-01T00:00:00.000Z",
			CreatorUserId: "fadb923c-e6bb-4283-a537-eb4d1150262e",
			Type: "mission",
			Release: "3.0.0",
			Entitlements: ["H2_LEGACY_EXPANSION"]
		},
		UserData: {},
		SMF: {}
	})
	controller.configManager.configs["Entrances"][
		"assembly:/_pro/scenes/navkit/absolution/scene_absolution.entity"
	] = ["7d5771d7-9623-8210-a83e-bb9f8c774181"]
	controller.configManager.configs["AgencyPickups"][
		"assembly:/_pro/scenes/navkit/absolution/scene_absolution.entity"
	] = []
	const locations = controller.configManager.getVersionedConfig(
		"LocationsData",
		"h3",
		false
	)
	locations.parents["LOCATION_PARENT_NAVKIT_HMA_ABSOLUTION"] = {
		Id: "LOCATION_PARENT_NAVKIT_HMA_ABSOLUTION",
		DisplayNameLocKey: "",
		GameAsset: "",
		Guid: "57558e56-54a7-8321-ad61-496b7dd8c170",
		Type: "location",
		Subtype: "location",
		RMTPrice: -1,
		GamePrice: -1,
		IsPurchasable: false,
		IsPublished: true,
		IsDroppable: false,
		Capabilities: [],
		Qualities: {},
		Properties: {
			Icon: "images/navkit/hma_absolution/tile.jpg",
			LockedIcon: "images/navkit/hma_absolution/tile.jpg",
			DlcImage: "images/livetile/dlc/tile_hitman3.jpg",
			DlcName: "GAME_STORE_METADATA_S3_GAME_TITLE",
			IsLocked: false,
			UpcomingContent: false,
			UpcomingKey: "UI_MENU_LIVETILE_CONTENT_UPCOMING_HEADLINE",
			Background: "images/navkit/hma_absolution/location.jpg",
			Order: 0,
			LimitedLoadout: false,
			NormalLoadoutUnlock: "",
			ProgressionKey: "LOCATION_NAVKIT_HMA_ABSOLUTION",
			Season: 1,
			RequiredResources: [
				"[assembly:/_pro/scenes/navkit/absolution/scene_absolution.entity].entitytemplate"
			],
			Entitlements: []
		}
	}
	locations.children["LOCATION_NAVKIT_HMA_ABSOLUTION"] = {
		Id: "LOCATION_NAVKIT_HMA_ABSOLUTION",
		Guid: "6758be66-98e5-8039-adbe-c38db4320d8f",
		Type: "location",
		Subtype: "sublocation",
		RMTPrice: -1,
		GamePrice: -1,
		IsPurchasable: false,
		IsPublished: true,
		IsDroppable: false,
		Capabilities: [],
		Qualities: {},
		Properties: {
			ParentLocation: "LOCATION_PARENT_NAVKIT_HMA_ABSOLUTION",
			Icon: "images/navkit/hma_absolution/tile.jpg",
			LockedIcon: "images/navkit/hma_absolution/tile.jpg",
			DlcImage: "images/livetile/dlc/tile_hitman3.jpg",
			DlcName: "GAME_STORE_METADATA_S3_GAME_TITLE",
			IsLocked: false,
			UpcomingContent: false,
			UpcomingKey: "UI_MENU_LIVETILE_CONTENT_UPCOMING_HEADLINE",
			Background: "images/navkit/hma_absolution/mission.jpg",
			Order: 0,
			LimitedLoadout: false,
			ProgressionKey: "LOCATION_NAVKIT_HMA_ABSOLUTION",
			CreateContractId: "d7cc42ca-3a71-8bc6-adef-58a7609370e3",
			HideProgression: false,
			RequiredResources: [
				"[assembly:/_pro/scenes/navkit/absolution/scene_absolution.entity].entitytemplate"
			],
			Entitlements: []
		}
	}
	controller.missionsInLocations["LOCATION_NAVKIT_HMA_ABSOLUTION"] = [
		"f1ee2d9a-f65d-8d95-ac74-be4a445b26fe"
	]
	const userDefault = getVersionedConfig("UserDefault", "h3", false)
	userDefault.Extensions.progression.Locations[
		"LOCATION_PARENT_NAVKIT_HMA_ABSOLUTION"
	] = { Xp: 0, Level: 1, PreviouslySeenXp: 0 }
	// A profile from before the mod doesn't have the location, without which Peacock doesn't count its challenges.
	controller.hooks.onUserLogin.tap(
		"NavKit.HMAAbsolution",
		(gameVersion, userId) => {
			if (gameVersion === "h3") {
				getUserData(
					userId,
					gameVersion
				).Extensions.progression.Locations[
					"LOCATION_PARENT_NAVKIT_HMA_ABSOLUTION"
				] ??= { Xp: 0, Level: 1, PreviouslySeenXp: 0 }
			}
		}
	)
	controller.hooks.contributeCampaigns.tap(
		"NavKit.HMAAbsolution",
		(
			campaigns,
			genSingleMissionFunc,
			genSingleVideoFunc,
			gameVersion
		) => {
			if (gameVersion !== "h3") {
				return
			}
			campaigns.push({
				Type: "",
				BackgroundImage:
					"images/navkit/hma_absolution/campaign.jpg",
				Name: "UI_NAVKIT_HMA_ABSOLUTION_CAMPAIGN",
				Image: "",
				Properties: {
					BackgroundImage:
						"images/navkit/hma_absolution/campaign.jpg"
				},
				StoryData: [
					genSingleMissionFunc(
						"f1ee2d9a-f65d-8d95-ac74-be4a445b26fe",
						gameVersion
					)
				]
			})
		}
	)
	log(LogLevel.INFO, "Loaded the campaign of NavKit.HMAAbsolution.")
}
