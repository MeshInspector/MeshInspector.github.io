/*
 @licstart  The following is the entire license notice for the JavaScript code in this file.

 The MIT License (MIT)

 Copyright (C) 1997-2020 by Dimitri van Heesch

 Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 and associated documentation files (the "Software"), to deal in the Software without restriction,
 including without limitation the rights to use, copy, modify, merge, publish, distribute,
 sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all copies or
 substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 @licend  The above is the entire license notice for the JavaScript code in this file
*/
var NAVTREE =
[
  [ "MeshLib JavaScript Docs", "index.html", [
    [ "About", "../index.html", null ],
    [ "Live Demo", "^https://demo.meshlib.io/", null ],
    [ "Getting Started", "../InstallationGuide.html", [
      [ "Python", "../MeshLibPythonSetupGuide.html", null ],
      [ "C++", "../MeshLibCppSetupGuide.html", null ],
      [ "C#", "../MeshLibCSharpSetupGuide.html", null ],
      [ "C", "../MeshLibCSetupGuide.html", null ],
      [ "JavaScript", "../MeshLibJsSetupGuide.html", null ],
      [ "Rust", "../MeshLibRustSetupGuide.html", null ],
      [ "Java", "../MeshLibJavaSetupGuide.html", null ],
      [ "CMake", "../MeshLibCmakeSetupGuide.html", null ]
    ] ],
    [ "License", "../License.html", null ],
    [ "How to cite", "../Citation.html", null ],
    [ "Tutorials", "../Tutorials.html", [
      [ "Create First Plugin using C++", "../FirstPluginTutorial.html", null ],
      [ "Support Generator Tool using C++", "../SupportGeneratorTutorial.html", null ]
    ] ],
    [ "Examples", "../Examples.html", [
      [ "C++ Application Based on MeshLib", "../Examples.html#CppApplication", [
        [ "Application Based on MeshLib", "../BasedApplication.html", null ]
      ] ],
      [ "General Samples", "../Examples.html#GeneralExamples", [
        [ "Mesh Load and Save", "../ExampleMeshLoadSave.html", null ],
        [ "Export Raw Triangles", "../ExampleMeshExport.html", null ],
        [ "Mesh Modification", "../ExampleMeshModification.html", null ],
        [ "Mesh Boolean", "../ExampleMeshBoolean.html", null ],
        [ "Mesh Decimate", "../ExampleMeshDecimate.html", null ],
        [ "Mesh Offset", "../ExampleMeshOffset.html", null ],
        [ "Mesh Weighted Offset", "../ExampleMeshOffsetWeighted.html", null ],
        [ "Mesh Fill Hole", "../ExampleMeshFillHole.html", null ],
        [ "Mesh Stitch Holes", "../ExampleMeshStitchHole.html", null ],
        [ "Mesh Fix Degeneracies", "../ExampleMeshFixDegeneracies.html", null ],
        [ "Signed Distance", "../ExampleSignedDistance.html", null ],
        [ "Signed Distance Point To Mesh", "../ExampleSignedDistancePointToMesh.html", null ],
        [ "Signed Distances", "../ExampleSignedDistances.html", null ],
        [ "Global Registration", "../ExampleGlobalRegistration.html", null ],
        [ "Mesh ICP", "../ExampleMeshICP.html", null ],
        [ "Mesh Extrude", "../ExampleMeshExtrude.html", null ],
        [ "Mesh Free Form Deformation", "../ExampleFreeForm.html", null ],
        [ "Mesh Laplacian Deformation", "../ExampleLaplacian.html", null ],
        [ "Mesh Denoise", "../ExampleNoiseDenoise.html", null ],
        [ "Triangulation", "../ExampleTriangulation.html", null ],
        [ "Points to Mesh", "../ExamplePointsToMesh.html", null ],
        [ "Contour Triangulation", "../ExampleContourTriangulation.html", null ],
        [ "Terrain Triangulation", "../ExampleTerrainTriangulation.html", null ],
        [ "Fusion", "../ExampleFusion.html", null ],
        [ "Text to Mesh", "../ExampleMeshFromText.html", null ]
      ] ],
      [ "Collisions", "../Examples.html#Collisions", [
        [ "Detect Collisions", "../ExampleDetectCollisions.html", null ],
        [ "Detect Collisions Precise", "../ExampleDetectCollisionsPrecise.html", null ],
        [ "Detect Self-Intersections", "../ExampleDetectSelfIntersections.html", null ]
      ] ],
      [ "Python Specific Samples", "../Examples.html#PythonSpecificExamples", [
        [ "Viewer", "../ExampleViewer.html", null ],
        [ "Volume Rendering", "../ExampleViewerVolumeRender.html", null ],
        [ "Plotly Visualization", "../ExamplePlotly.html", null ],
        [ "Using Numpy", "../ExampleNumpy.html", null ],
        [ "Numpy Triangulation", "../ExampleNumpyTriangulation.html", null ],
        [ "Offset with Cuda", "../ExampleCudaOffset.html", null ],
        [ "Open Dicom Files", "../ExampleDicomFiles.html", null ]
      ] ]
    ] ],
    [ "Switching from Other Libraries", "../SwitchingFromOtherLibraries.html", null ],
    [ "Package Overview", "../PackageOverview.html", [
      [ "File Format Support", "../FileFormatSupport.html", null ],
      [ "Mesh Structure", "../MeshStructureOverview.html", null ],
      [ "Basic Math Types", "../BasicMathTypesOverview.html", null ],
      [ "Float vs Double", "../FloatVSDouble.html", null ],
      [ "Data Model Class Hierarchy", "../DataModel.html", null ],
      [ "Spaces and Transformations", "../SpacesHelp.html", null ],
      [ "How to use С++ Example Plugin", "../ExamplePluginOverview.html", null ],
      [ "State Plugins Overview", "../StatePluginsHelp.html", null ],
      [ "How to Add Plugin", "../HowtoAddPluginOverview.html", null ],
      [ "How to Connect a 3D Scanner", "../ScannerBackendGuide.html", null ],
      [ "Internationalization Guide", "../I18nGuide.html", null ]
    ] ],
    [ "API", "../APIPage.html", [
      [ "C++", "../Cpp/APICppPage.html", null ],
      [ "Python", "../Py/APIPyPage.html", null ],
      [ "C", "../C/APICPage.html", null ],
      [ "C#", "../Csharp/APICsharpPage.html", null ],
      [ "JavaScript", "APIJsPage.html", [
        [ "Namespace List", "namespaces.html", [
          [ "Namespace List", "namespaces.html", "namespaces_dup" ],
          [ "Namespace Members", "namespacemembers.html", [
            [ "All", "namespacemembers.html", "namespacemembers_dup" ],
            [ "Functions", "namespacemembers_func.html", "namespacemembers_func" ],
            [ "Enumerations", "namespacemembers_enum.html", null ],
            [ "Enumerator", "namespacemembers_eval.html", null ]
          ] ]
        ] ],
        [ "Class List", "annotated.html", [
          [ "Class List", "annotated.html", "annotated_dup" ],
          [ "Class Index", "classes.html", null ],
          [ "Class Hierarchy", "hierarchy.html", "hierarchy" ],
          [ "Class Members", "functions.html", [
            [ "All", "functions.html", "functions_dup" ],
            [ "Functions", "functions_func.html", "functions_func" ],
            [ "Variables", "functions_vars.html", "functions_vars" ]
          ] ]
        ] ],
        [ "File List", "files.html", [
          [ "File List", "files.html", "files_dup" ],
          [ "File Members", "globals.html", [
            [ "All", "globals.html", "globals_dup" ],
            [ "Functions", "globals_func.html", "globals_func" ],
            [ "Enumerations", "globals_enum.html", null ],
            [ "Enumerator", "globals_eval.html", "globals_eval" ]
          ] ]
        ] ]
      ] ],
      [ "Rust", "../Rust/APIRustPage.html", null ],
      [ "Java", "../Java/APIJavaPage.html", null ]
    ] ],
    [ "Third-Party Dependencies", "../ThirdParty.html", null ]
  ] ]
];

var NAVTREEINDEX =
[
"../APIPage.html",
"__all_8d_8mts.html#a0aaa2ca9f0e16f29713208cff96951ae",
"__all_8d_8mts.html#a1efa0986c4276f9724da0ec52578158c",
"__all_8d_8mts.html#a2e2b5c8e17eb600548cf6db0f9455dda",
"__all_8d_8mts.html#a3ffee1dd7072c0b9b22594368e823d63",
"__all_8d_8mts.html#a5214c9418dededae9acc5e8d058d54c4",
"__all_8d_8mts.html#a6782c23a5e909e2f79ec51a2e1a5d607",
"__all_8d_8mts.html#a7ac954f7be84ab181f022d5cfb16ed6e",
"__all_8d_8mts.html#a8d195406c4656f89ebd8c2e4071edb0b",
"__all_8d_8mts.html#a9e45152de3524985a30b45e0f5a97b58",
"__all_8d_8mts.html#ab08c9538b1f8cb5d600c9c6b85373e27adc18d83abfd9f87d396e8fd6b6ac0fe1",
"__all_8d_8mts.html#ac694a621502a13693ebb5e19dfbc7364",
"__all_8d_8mts.html#ad9a1dfccc58f5be9434d2e91e68f853e",
"__all_8d_8mts.html#aeb9d5c12436c065ddb8c4916264a2ee7",
"__all_8d_8mts.html#afc6e90026099c08093d2dba767548f3ca3039f35ab58a07083e8666ef370a7a16",
"classAABBTreePolyline2.html#acc8bb7b23d003c53ea1eee1e3aacb723",
"classAddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizePropertyType__diameter__MR__39aa344e4d984b5e84a0ec28f85ea294.html#a88eb6b4122dc5adc89a7fb4801f54855",
"classAlphaShapeNei.html#a731057ea2d2562403391810dd0c82d76",
"classBSplineCurve.html#ac7e3520d569543ef36d713dfe0630679",
"classBitSet.html#a6db2237e4418ebfff935cf0f7518e736",
"classBox1i64.html#a565a33cc16ff6cc6c780fa7ee6ee6888",
"classBox3i.html#a98fbd8cd5a7bc46021f84e4a83e66a55",
"classBuffer__MR__Id__MR__SurfaceDistanceStartTag__MR__Id__MR__SurfaceDistanceStartTag.html#a87e0890b75df9bc71449e1a3cdfef8d1",
"classCNCMachineSettings.html",
"classChangePointCloudPointsAction.html#aa35e6bc24649e4c2eedde6b0639d6e13",
"classCircleObject.html#af1f51d69c2f8849426bf639e0813ad2c",
"classConeObject.html#a808664c7f5cbac14982e3180245cb47f",
"classCutMeshParameters.html#a11bf6ef3237b7e26272b6344092af595",
"classDecimateSettings.html#a6decdf0d7367792dc444353119dbfdf3",
"classDistanceMap.html#ad11f858ce454ab2736a4489beeed8a07",
"classDracoSaveOptions.html#aa13af2485a2ea88553c97bad6fbc5359",
"classEdgePathsAStarBuilder.html#aaa4f4c926f146c31fb229b703215d77c",
"classEdges.html#aab21d1d2679f771d6c3b2420b2424b29",
"classFaceColors.html#ab1f17a2a7e149d46885670c1c7cbea53",
"classFanRecordWithCenter.html#a977ebdb911d057d9862bab9844581075",
"classFeatures_1_1MeasureResult__Angle.html#ac1848449d51ea5855309ce8f46946f2f",
"classFillHoleItemEdge.html#ab47fe162f9763e4e7d209d22b653b45d",
"classFixUndercuts_1_1FindParams.html#ab1da137a759c497d389e39821a01c398",
"classGraph.html#ac303520a31646bbb12048471fca0ff77",
"classHeap__double__MR__GraphEdgeId__std__greater__double.html#a2b41806cc32995523a301a7c85d184b2",
"classId__MR__ICPElemtTag.html#ae3d355090a70b365b4adb3856b03d870",
"classLaplacian.html#a2a69c5f053989af51db1dc3f2c393a98",
"classLineObject.html#afab0f6763e402137c6347eef0534f786",
"classMarchingCubesByParts.html#ad3e5ea0f12f2c16d4e6eb716e6b32a88",
"classMatrix4__unsigned__char.html#ac9fd33198970b9f93ea0a9b8d71959ff",
"classMeasurementObject.html#abf162c9e9d50409dcd652ae1995bf170",
"classMeshBuilder_1_1BuildSettings.html#abc72c4c9374d07a91bfaff7ce3cc32af",
"classMeshFromVoxelsPostProcessingParams.html#aec556b9682fe38ba9d641d7f1cc924de",
"classMeshOrPoints.html#add96e08046b02cb6a4d3428e56a96b51",
"classMeshToDistanceMapParams.html#ad2570b5decfbdc1d0d67360bdc26335b",
"classMeshVoxelsConverter.html#a5935eeb07a6b71634652e2133e44f05c",
"classNesting_1_1IBoxNestingPriority.html",
"classNoDefInit__MR__GraphEdgeId.html#a898836b235a29cacd966ff3db59f3754",
"classNodeBitSet.html#aaa860a12acf174b97e80df30381eb243",
"classObjMap.html#ac22a920786d6553247cabe8261673716",
"classObjectDistanceMap.html#a8e060bbe4e10367380a938b3ff0d9a56",
"classObjectLabel.html#a237fe0fa9d46ef421875cd755ea0011a",
"classObjectLinesHolder.html#a09be447319a63bf0f190742696fb9f5c",
"classObjectMesh.html#aa6d791ec66092910e12d241e88fd74de",
"classObjectMeshHolder.html#adccb74546dcfd9274e5c40729f2669e7",
"classObjectPointsHolder.html#a8222cd798b3304a406d1f73da06a25e0",
"classObjectVoxels.html#ab2e1e89608f28cf0826941bced2f7c54",
"classParabolaf.html#ad1f0754f89645d141d60366de9503f25",
"classPlanarTriangulation_1_1TriangulationParameters.html#ade6fc943327c0bf4d91ecdb0cf79c12c",
"classPointCloud.html#a6c298ddebd49f9c3804723877f3f78c1",
"classPointObject.html#a81330cf873a75d0669c770c5cb73f63e",
"classPointsSave_1_1CtmSavePointsOptions.html#a237f755aa6f94a63880f6aa106a553cd",
"classPolylineProjectionWithOffsetResult3.html#a048742143edc5a3dbc5ccdeeed9f40b1",
"classPrecipitationSimulator.html",
"classRadiusMeasurementObject.html#a8b51dcf1d7877492a8e5461496d903d7",
"classRegionId.html#afa32212f65ffa569c15a4f1b8b2579d4",
"classSceneRootObject.html#afafef5727f64131c012289646f375e51",
"classSharpenMarchingCubesMeshSettings.html#a71a3efc72660b8d2ec90e98b824c9aa7",
"classSphere2f.html#a23c54cdce9b3a5a2031c575c1216726b",
"classSurfaceDistanceBuilder.html#a226d504b03599ec93ca9856888da0cf4",
"classSymMatrix4__unsigned__char.html#a3ff51bed9f7a6e08b8a2e974769923ab",
"classTextureBitSet.html#abca5e4fffa72c2fb1787edee28493cc5",
"classTriCornerUVCoords.html#addb42d483fc8eb35b3d5b2a2211ae2c9",
"classTriangulationParameters.html#a878923c1e46dfe337c7f2bc8dc55a6b0",
"classUndirectedEdge2RegionMap.html#a263ecf1da78875e1d3095ed801204368",
"classUndirectedEdgeMap.html#ad30ffe3e2456691e06afec2f510d53cb",
"classVdbVolume.html#ada531623c4f23475c829c20d56377428",
"classVector__MR__AABBTreeNode__MR__AABBTreeTraits__MR__UndirectedEdgeTag__MR__Box2f__MR__NodeId.html#a3d836fbc09918e078282c85da66f9383",
"classVector__MR__AlphaShapeNei.html#ac7ae470c8e3af83655d96dd7549fb618",
"classVector__MR__EdgeId__MR__FaceId.html#a382c33835adc26f7d8c2b2804e6f783e",
"classVector__MR__GraphEdgeId__MR__GraphEdgeId.html#a877137d5b053990700addbfda8be198d",
"classVector__MR__Id__MR__SurfaceDistanceStartTag__MR__Id__MR__SurfaceDistanceStartTag.html#aae4f3907113dd042fa2ac4876137e92b",
"classVector__MR__ModelPointsData__MR__ObjId.html#a72073c22c7e3f901d04e451d44cb5f82",
"classVector__MR__ObjId__MR__VoxelId.html#abdf9893984818e5b0459171d4dc156dc",
"classVector__MR__QuadraticForm3f__MR__VertId.html#a24fad8550dc38265092cc51777f07e62",
"classVector__MR__Vector2d.html#a4d4c3b258b2739d7265618a554eba5cd",
"classVector__MR__Vector__MR__ICPGroupPairs__MR__Id__MR__ICPElemtTag__MR__Id__MR__ICPElemtTag.html#a679d1be415867328d8c724b1895b1b15",
"classVector__MR__VertId.html#ae4ae75be73de2c07f5d34df533978625",
"classVector__MR__WatershedGraph__BasinInfo__MR__GraphVertId.html#aec69aa25bd0ffd6617cf6114ceb8ea3a",
"classVector__int.html#a2252ca6ffe576eebf197b35a684e3b80",
"classVector__int__MR__UndirectedEdgeId.html#a42481ed487f3dc327633e51639c64c03",
"classVector__std__filesystem__path__MR__TextureId.html#a6de02a51d988436d1359ceb8e67018be",
"classVector__unsigned__short__MR__VoxelId.html#ac399f5b13651bcf1b1d610e24b06d254",
"classVertCoords.html#a828338f660be85918713e5307e5b1759",
"classViewportMask.html#a14132dc3b6a03f433610695531ba69f5",
"classVisualObject.html#af1b9122e9b946a3e6bf6556e0d030f61",
"classVoxelTraits__std__function__unsigned__char__func__from__const__MR__Vector3i__ref.html#a3880e386e652cf6dc84199886abfc58d",
"classWeightedShell_1_1ParametersMetric.html#a095f068e75df197d806c39a60fb53d74",
"classexpected__MR__FittedSmoothSurface__std__string.html#aa1544fdf09ff7b38f68749e0605fdaf4",
"classexpected__MR__SimpleVolume__std__string.html#a793d120dd4fa575e6b04f57379d96d1a",
"classexpected__std__pair__std__vector__MR__VertBitSet__int__std__string.html#aab9967c61d70e91591972cc241667ac9",
"classphmap_1_1phmap__flat__hash__map__MR__EdgeId__MR__EdgeId__phmap__Hash__MR__EdgeId__phmap__Eqc9f4efd2cb6d8100fdcd5ad4d71a7f85.html#a3135d928f2ed65df41b2b287e545ea9e",
"classphmap_1_1phmap__flat__hash__map__MR__NodeId__MR__NodeId__phmap__Hash__MR__NodeId__phmap__Eq14b0867bb0dcef1871382c11e22302c1.html",
"classphmap_1_1phmap__flat__hash__map__MR__UndirectedEdgeId__MR__EdgeId__phmap__Hash__MR__Undirecb07aa701e827768993e5cf9db3255e50.html#a25106691e435955442af4ef79b6554c4",
"classphmap_1_1phmap__flat__hash__map__MR__VertId__MR__VertPathInfo__phmap__Hash__MR__VertId__phm4ab454b36134eb2f4ca486436e67bafe.html#af02653d614d5778c62c945c737e2cbd3",
"classphmap_1_1phmap__flat__hash__map__std__filesystem__path__std__string__phmap__Hash__std__file7fdcc8246726adcea056d07728750a15.html#a4e61a71f4275fbd0dbf5fc881d659126",
"classstd__function__MR__FunctionVolume__from__const__MR__Mesh__ref__const__MR__WeightedShell__DistanceVolumeCreationParams__ref.html#ab30227e00763dea38807098b5c5f1bf9",
"classstd__function__double__from__MR__VertId__MR__VertId__MR__VertId.html#a1443fae6e6a3a8dc408e47deae0ddc0b",
"classstd__function__void__from__MR__ObjId__MR__MeshOrPoints__ProjectionResult.html#a8dcbd9f1621b4f842fb1b32a595d600d",
"classstd__optional__MR__HoleFillPlan.html#af919789c207642437839f74ee2950571",
"classstd__optional__MR__VertCoords2.html#af0cba24d37b4caddbf496a17b96e42f7",
"classstd__pair__const__MR__EdgeId__MR__EdgeId.html#ac5010f073a9905cf17ba664c0fc16ba0",
"classstd__shared__ptr__MR__AddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizeProper668f39795a2d30725df52f1da960e10b.html#a4e193fbb5b2c22ae3332d1d2f485fcf4",
"classstd__shared__ptr__MR__ChangeMeshCreasesAction.html#ad67f029e7d54c19115e4d6765c1e7728",
"classstd__shared__ptr__MR__ChangePointCloudAction.html#a5193eff8404df2f529a8d7baaaf3a9a0",
"classstd__shared__ptr__MR__ComputePointsToDistanceVolume.html#a2ceb08b066fd160663742e8c3a0a1472",
"classstd__shared__ptr__MR__Matrix__float.html#ac2629e8a4c47d48bfa78dbe6ec5bad7d",
"classstd__shared__ptr__MR__ObjectVoxels.html#a44cbd1fae00833c22ae044588ff03dcd",
"classstd__shared__ptr__MR__SphereObject.html#aeb9dae79ea2b938c3c3654e9139b019a",
"classstd__variant__MR__FaceMap__phmap__flat__hash__map__MR__FaceId__MR__FaceId__phmap__Hash__MR_b48ad3e3ea373164e028ef048542c23a.html#adf2a5b54199e9bda40ca5b3b934731d6",
"classstd__vector__MR__AABBTreeNode__MR__ObjTreeTraits__MR__Allocator__MR__AABBTreeNode__MR__ObjTreeTraits.html#ab548282972305c9d6ac0dc335d98ead5",
"classstd__vector__MR__BoxedLeaf__MR__AABBTreeTraits__MR__UndirectedEdgeTag__MR__Box3f__MR__Alloc6c922bd2022e30bd7c52c7192743584d.html#acfda4fe568cd9558692d3e9faa7e6cd8",
"classstd__vector__MR__EdgeId__MR__Allocator__MR__EdgeId.html#aabb70806c71746669ac116edd31ed555",
"classstd__vector__MR__FanRecordWithCenter.html",
"classstd__vector__MR__GcodeProcessor__MoveAction.html#ae512d3d6b21ff66b81571f074a11db37",
"classstd__vector__MR__Id__MR__ICPElemtTag__MR__Allocator__MR__Id__MR__ICPElemtTag.html#a3764965b84fc1a8046774f9c4edb11c5",
"classstd__vector__MR__MeshIntersectionResult.html",
"classstd__vector__MR__Nesting__MeshXf__MR__Allocator__MR__Nesting__MeshXf.html#aef207cafb154f0716d2a394121e90561",
"classstd__vector__MR__OutEdge.html#aa178e59964bb19ba90763755680f4f26",
"classstd__vector__MR__RegionId__MR__Allocator__MR__RegionId.html#a27a02fb283c3702ac5e54939fee044dd",
"classstd__vector__MR__UndirectedEdgeId__MR__Allocator__MR__UndirectedEdgeId.html#a23271a6ada968a02ca15c5a59a84608f",
"classstd__vector__MR__Vector3d.html#ada849af599670533db92fe1e9a8bfca7",
"classstd__vector__MR__VertBitSet.html#aa86769b76126406001ffe39eac03b325",
"classstd__vector__MR__WeightedShell__ParametersRegions__Region.html#aa0b0f11e76b1af80ac965d44c9419eb2",
"classstd__vector__float__MR__Allocator__float.html#a7d0146cb6b9f68b411b472744978b133",
"classstd__vector__std__array__std__filesystem__path__4.html#aad413467cb10965559d8351a378f6fa7",
"classstd__vector__std__shared__ptr__MR__Mesh.html#a27217d240a698eac5c0d1597db0bf6bb",
"classstd__vector__std__shared__ptr__const__MR__Object.html#a2d3c820de143d578b2d0c9d430050420",
"classstd__vector__std__vector__MR__Vector2f.html#a296f2c36bd832b40bd6dba946ec030c3",
"functions_vars_q.html",
"index_8d_8mts.html#a162de34387f98faacada4368627557fd",
"index_8d_8mts.html#a374c46d200700862e3f185682a46174c",
"index_8d_8mts.html#a5add1605deeea0b317d554e11e6faf77",
"index_8d_8mts.html#a7ec382f8fdce0be731d478c66d8b2acd",
"index_8d_8mts.html#a9d70dd2a53e2ddfc11ddb2f5e3b90169",
"index_8d_8mts.html#ac728ec3b2281ea263aa2a45b358d5996",
"index_8d_8mts.html#aeb839fae2a1db2b5800426cebb02d0f4",
"namespaceGcodeLoad.html#aa445388570eb0ae459a621e26f965909",
"namespaceMeshLoad.html#ab435e2d7db551d278368a679b9219d10",
"namespacePointsSave.html#ad85a32d12a616754ff8403858e44488d"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';